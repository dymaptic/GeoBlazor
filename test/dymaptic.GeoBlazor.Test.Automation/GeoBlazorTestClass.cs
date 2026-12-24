using Microsoft.Playwright;
using Polly;
using Polly.Retry;
using System.Web;
using DelayBackoffType = Polly.DelayBackoffType;


namespace dymaptic.GeoBlazor.Test.Automation;

public abstract class GeoBlazorTestClass : PlaywrightTest
{
    private IBrowserContext Context { get; set; } = null!;

    private PageGotoOptions PageGotoOptions => new() { WaitUntil = WaitUntilState.Commit, Timeout = 60_000 };

    [TestInitialize]
    public async Task TestSetup()
    {
        _testStopwatch.Start();

        // transient error on setup found, seems to be very rare, so we will just retry
        await _retryPipeline.ExecuteAsync(async _ => await Setup());
    }

    [TestCleanup]
    public async Task TestCleanup()
    {
        var fullTestName = $"{GetType().Name.Split('_').Last()}.{TestContext.TestName}";
        Trace.WriteLine($"Test {fullTestName}: {TestContext.CurrentTestOutcome}");

        try
        {
            switch (TestContext.CurrentTestOutcome)
            {
                case UnitTestOutcome.Passed:
                    if (!TestConfig.InconclusiveTests[ProcessName.WEB_TEST].ContainsKey(fullTestName)
                        && TestConfig.FilteredTests[ProcessName.WEB_TEST].Any(t => t.TestName == fullTestName))
                    {
                        TestConfig.PassedTests[ProcessName.WEB_TEST].TryAdd(fullTestName, "Test Passed!");
                    }

                    break;
                case UnitTestOutcome.Failed:
                    TestConfig.FailedTests[ProcessName.WEB_TEST].TryAdd(fullTestName, "Test Failed");
                    TestConfig.PassedTests[ProcessName.WEB_TEST].TryRemove(fullTestName, out _);

                    break;
                case UnitTestOutcome.Inconclusive:
                    TestConfig.InconclusiveTests[ProcessName.WEB_TEST].TryAdd(fullTestName, "Test Inconclusive");
                    TestConfig.PassedTests[ProcessName.WEB_TEST].TryRemove(fullTestName, out _);

                    break;
                case UnitTestOutcome.Ignored:
                    TestConfig.FilteredTests[ProcessName.WEB_TEST].RemoveAll(t => t.TestName == fullTestName);
                    TestConfig.PassedTests[ProcessName.WEB_TEST].TryRemove(fullTestName, out _);

                    break;
            }

            if (TestOK())
            {
                foreach (var context in _contexts)
                {
                    await context.CloseAsync().ConfigureAwait(false);
                }
            }

            _contexts.Clear();

            // Return browser to pool instead of abandoning it
            if (_pooledBrowser is not null)
            {
                try
                {
                    await BrowserPool.GetInstance(BrowserType, _launchOptions!, TestConfig.BrowserPoolSize)
                        .ReturnAsync(_pooledBrowser)
                        .ConfigureAwait(false);
                }
                catch (Exception ex)
                {
                    Trace.WriteLine($"Error returning browser to pool: {ex.Message}", ProcessName.WEB_TEST);
                }
            }
        }
        finally
        {
            _pooledBrowser = null;

            Trace.WriteLine($"Test {TestContext.TestName} completed in {_testStopwatch.Elapsed.Minutes}m {_testStopwatch.Elapsed.Seconds}s. {TestContext.CurrentTestOutcome}", ProcessName.WEB_TEST);
            _testStopwatch.Stop();
        }
    }

    protected async Task RunTestImplementation(string testName)
    {
        if (TestConfig.UnitOnly)
        {
            TestConfig.FilteredTests[ProcessName.WEB_TEST].RemoveAll(t => t.TestName == testName);

            return;
        }

        var page = await Context
            .NewPageAsync()
            .ConfigureAwait(false);
        page.Console += HandleConsoleMessage;
        page.PageError += HandlePageError;

        // The test app restores the previous run's counters from sessionStorage, because
        // RetainResultsOnReload defaults to true and only the app's own settings checkbox turns it off. A
        // page load therefore renders "Passed: 1" before it has run anything, and this harness reads that
        // counter to decide the outcome. Combined with the page-drive retry below - which reuses the page and
        // its sessionStorage - a retried attempt could report green off the attempt before it, which is how
        // LayerListWidgetTests.TestLayerListWidgetWithHtmlContent passed while the run it clicked was still
        // hanging. Clear the retained results before every navigation so the counters can only ever come
        // from a run this harness started.
        await Context.AddInitScriptAsync("() => sessionStorage.removeItem('testResults')")
            .ConfigureAwait(false);

        try
        {
            string testUrl = BuildTestUrl(testName);

            using var testCts = CancellationTokenSource.CreateLinkedTokenSource(TestConfig.Cts.Token);
            testCts.CancelAfter(TestConfig.WebTestTimeout);

            var context = ResilienceContextPool.Shared.Get(
                new ResilienceContextCreationArguments(testName, null, testCts.Token));

            await _retryPipeline.ExecuteAsync(async ctx =>
            {
                _consoleMessages[testName] = [];
                _errorMessages[testName] = [];

                Trace.WriteLine($"Navigating to {testUrl}", ProcessName.WEB_TEST);

                await page.GotoAsync(testUrl, PageGotoOptions);
                Trace.WriteLine($"Page loaded for {testName}", ProcessName.WEB_TEST);

                if (ctx.CancellationToken.IsCancellationRequested)
                {
                    return;
                }

                // Skip section toggle click if already expanded (optimization)
                ILocator sectionToggle = page.GetByTestId("section-toggle");
                var isExpanded = await sectionToggle.GetAttributeAsync("aria-expanded");

                if (isExpanded != "true")
                {
                    await sectionToggle.ClickAsync();
                }

                if (ctx.CancellationToken.IsCancellationRequested)
                {
                    return;
                }

                ILocator testBtn = page.GetByText("Run Test");
                await testBtn.ClickAsync();

                if (ctx.CancellationToken.IsCancellationRequested)
                {
                    return;
                }

                ILocator passedSpan = page.GetByTestId("passed");
                ILocator failedSpan = page.GetByTestId("failed");
                ILocator inconclusiveSpan = page.GetByTestId("inconclusive");

                BrowserRunOutcome outcome = await WaitForBrowserRunAsync(page, passedSpan, failedSpan,
                    inconclusiveSpan, ctx.CancellationToken);

                if (outcome == BrowserRunOutcome.Inconclusive)
                {
                    var (messages, errors) = CheckMessages(testName);
                    Trace.WriteLine(messages, ProcessName.WEB_TEST);

                    if (!string.IsNullOrWhiteSpace(errors))
                    {
                        // report errors but don't fail the test
                        Trace.WriteLine(errors, ProcessName.WEB_TEST_ERROR);
                    }

                    // Inconclusive we treat as passing for our automation purposes
                    Trace.WriteLine($"{testName} Inconclusive", ProcessName.WEB_TEST);
                    TestConfig.InconclusiveTests[ProcessName.WEB_TEST].TryAdd(testName, "Test Inconclusive");
                }
                else if (outcome == BrowserRunOutcome.Failed)
                {
                    // The browser ran the test and it failed. Its own assertion message and stack trace are
                    // rendered on the page, so surface them here instead of the counters.
                    string onPageDetail = await CaptureOnPageDetailAsync(page, testName);

                    throw new InvalidOperationException(
                        $"{testName} failed in the browser.{onPageDetail}");
                }
                else
                {
                    var (messages, errors) = CheckMessages(testName);
                    Trace.WriteLine(messages, ProcessName.WEB_TEST);

                    if (!string.IsNullOrWhiteSpace(errors))
                    {
                        // these are typically browser console errors, the assertions in the
                        // test runner web app decides whether to fail the test or not
                        // so we just log here
                        Trace.WriteLine(errors, ProcessName.WEB_TEST_ERROR);
                    }

                    Trace.WriteLine($"{testName} Passed", ProcessName.WEB_TEST);
                    Trace.WriteLine($"{testName}: Adding 1 passed tests to total test count", ProcessName.WEB_TEST);
                }
            }, context);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            // Read the inconclusive state off the page this run drove, not off the run-wide set: a name that
            // an earlier attempt, or another page, recorded as inconclusive says nothing about this run.
            bool inconclusiveOutcome = await PageReportsInconclusive(page);
            bool listedInWebTestScope = TestConfig.FilteredTests[ProcessName.WEB_TEST]
                .Any(t => t.TestName == testName);

            WebTestAccounting.FailureDisposition disposition =
                WebTestAccounting.DispositionFor(inconclusiveOutcome, listedInWebTestScope);

            if (disposition == WebTestAccounting.FailureDisposition.Suppress)
            {
                // the test skipped itself, which automation treats as a skip: record the outcome the
                // try-block path records, so TestCleanup keeps the test out of the pass count.
                Trace.WriteLine($"{testName} Inconclusive", ProcessName.WEB_TEST);
                TestConfig.InconclusiveTests[ProcessName.WEB_TEST].TryAdd(testName, "Test Inconclusive");

                return;
            }

            if (disposition == WebTestAccounting.FailureDisposition.ReportAndFlagAccountingGap)
            {
                Trace.WriteLine(
                    $"{testName} failed but is not in the web-test list, so the accounting has drifted "
                    + "from the tests the host ran.",
                    ProcessName.WEB_TEST_ERROR);
            }

            var (messages, errors) = CheckMessages(testName);
            Trace.WriteLine(messages, ProcessName.WEB_TEST);
            Trace.WriteLine(errors, ProcessName.WEB_TEST_ERROR);

            // Capture the actual exception (Playwright timeout, assertion, navigation error, etc.) - not
            // just browser console text, which is empty when the page fails before logging anything. Without
            // this the FINAL_SUMMARY failure details were blank and the real cause was invisible.
            string failureDetail = $"{ex.GetType().Name}: {ex.Message}";
            if (!string.IsNullOrWhiteSpace(messages))
            {
                failureDetail += $"{Environment.NewLine}Console: {messages}";
            }
            if (!string.IsNullOrWhiteSpace(errors))
            {
                failureDetail += $"{Environment.NewLine}Errors: {errors}";
            }

            // Capture the on-page assertion detail. When "Passed: 0" the in-browser test's own assertion
            // failed and rendered its exception message + stack trace into the result container (id ==
            // the method name, see TestRunnerBase). ex.Message here is only the outer Playwright
            // "expected Passed: 1" text; the real cause (which assertion, what value) lives in that
            // container and is otherwise never logged.
            try
            {
                failureDetail += await CaptureOnPageDetailAsync(page, testName);
            }
            catch
            {
                // best-effort diagnostic capture; never mask the original failure
            }

            failureDetail += $"{Environment.NewLine}{ex.StackTrace}";

            TestConfig.FailedTests[ProcessName.WEB_TEST][testName] = failureDetail;

            Assert.Fail($"{testName} Failed: {ex.Message}");
        }
        finally
        {
            page.Console -= HandleConsoleMessage;
            page.PageError -= HandlePageError;
        }
    }

    /// <summary>
    ///     Opens one page in this test's browser context and navigates it to <paramref name="relativeUrl" /> under
    ///     the running web test app, for a test that drives the app directly instead of through the test-runner
    ///     pages that <see cref="RunTestImplementation" /> clicks through.
    /// </summary>
    /// <param name="relativeUrl">
    ///     The app-relative URL to open, query string included, beginning with <c>/</c>.
    /// </param>
    /// <param name="navigationTimeout">
    ///     How long to wait for the navigation to commit. The page's own run can finish later than this.
    /// </param>
    /// <returns>The open page. The caller closes it.</returns>
    /// <exception cref="InvalidOperationException">The test's browser context is not set up yet.</exception>
    protected async Task<IPage> OpenAppPageAsync(string relativeUrl, TimeSpan navigationTimeout)
    {
        if (Context is null)
        {
            throw new InvalidOperationException(
                "The test's browser context is not set up, so no page can be opened. TestSetup must run first.");
        }

        IPage page = await Context.NewPageAsync();

        await page.GotoAsync($"{TestConfig.TestAppUrl}{relativeUrl}", new PageGotoOptions
        {
            WaitUntil = WaitUntilState.Commit,
            Timeout = (float)navigationTimeout.TotalMilliseconds
        });

        return page;
    }

    /// <summary>
    ///     How a browser test run ended, read from the runner's own counters.
    /// </summary>
    private enum BrowserRunOutcome
    {
        Passed,
        Failed,
        Inconclusive
    }

    /// <summary>
    ///     Waits for the runner to report an outcome instead of waiting five seconds for the passed counter to
    ///     reach one.
    /// </summary>
    /// <remarks>
    ///     The runner renders <c>Passed: 0</c> the moment a run starts, so a fixed text timeout reported a test
    ///     that was merely still running as a failure, and never read the <c>failed</c> counter at all. Inside the
    ///     browser the wait for a map or layer view times out after ten seconds, so a test that failed there
    ///     arrived here as "expected Passed: 1" with its assertion text unread. Polling both counters for the
    ///     same window a slow map gets keeps those two outcomes apart and stops failing slow tests.
    /// </remarks>
    private static async Task<BrowserRunOutcome> WaitForBrowserRunAsync(IPage page, ILocator passed,
        ILocator failed, ILocator inconclusive, CancellationToken token)
    {
        DateTime deadline = DateTime.UtcNow.AddSeconds(BrowserRunWindowSeconds);

        while (DateTime.UtcNow < deadline)
        {
            token.ThrowIfCancellationRequested();

            if (await PageReportsInconclusive(page))
            {
                return BrowserRunOutcome.Inconclusive;
            }

            if (await CounterReachedAsync(passed, 1))
            {
                return BrowserRunOutcome.Passed;
            }

            if (await CounterReachedAsync(failed, 1))
            {
                return BrowserRunOutcome.Failed;
            }

            await Task.Delay(CounterPollInterval, token);
        }

        throw new TimeoutException($"The test runner reported no outcome within {BrowserRunWindowSeconds} "
            + "seconds. The run may still be in progress in the browser, or its results never rendered.");
    }

    /// <summary>
    ///     Whether a runner counter such as <c>Passed: 1</c> has reached <paramref name="expected" />. A counter
    ///     the runner has not rendered yet reads as zero.
    /// </summary>
    private static async Task<bool> CounterReachedAsync(ILocator counter, int expected)
    {
        if (await counter.CountAsync() == 0)
        {
            return false;
        }

        return ParseCounter(await counter.First.InnerTextAsync()) >= expected;
    }

    /// <summary>
    ///     The count a runner counter reads, or <c>-1</c> when the text is not a counter. The runner renders
    ///     <c>Passed: 0</c>, <c>Failed: 2</c>, and <c>Inconclusive: 1</c>, and a counter that has not rendered at
    ///     all reaches this as an empty string.
    /// </summary>
    internal static int ParseCounter(string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return -1;
        }

        int separator = text.LastIndexOf(':');

        return separator >= 0 && int.TryParse(text[(separator + 1)..].Trim(), out int count)
            ? count
            : -1;
    }

    /// <summary>
    ///     The browser's own account of why a test failed - its assertion message and stack trace, the view's
    ///     error overlay, and the counters - as text to append to a failure message.
    /// </summary>
    private static async Task<string> CaptureOnPageDetailAsync(IPage page, string testName)
    {
        string methodName = testName.Contains('.') ? testName.Split('.').Last() : testName;
        string detail = string.Empty;

        // Prefer the per-method result container. But tests that throw during map/component render surface the
        // error via <ErrorHandler> OUTSIDE that container (and the passed/failed spans never render at all ->
        // "element(s) not found"). So when the method container is empty or only holds the button row, climb to
        // the enclosing .result-section, whose innerText includes the ErrorHandler output and the counts.
        string onPageDetail = string.Empty;
        ILocator methodContainer = page.Locator($"#{methodName}");

        if (await methodContainer.CountAsync() > 0)
        {
            onPageDetail = (await methodContainer.First
                .InnerTextAsync(new LocatorInnerTextOptions { Timeout = 5_000 })).Trim();
        }

        // "Run Test\nPause for Interaction\nStop" is the bare button row with no result yet.
        bool onlyButtons = onPageDetail.Length == 0
            || onPageDetail.Replace("\n", " ").Replace("Run Test", "").Replace("Pause for Interaction", "")
                .Replace("Stop", "").Trim().Length < 8;

        if (onlyButtons)
        {
            ILocator section = methodContainer.Locator("xpath=ancestor::div[contains(@class,'result-section')][1]");

            if (await section.CountAsync() > 0)
            {
                string sectionText = (await section.First
                    .InnerTextAsync(new LocatorInnerTextOptions { Timeout = 5_000 })).Trim();

                if (sectionText.Length > onPageDetail.Length)
                {
                    onPageDetail = sectionText;
                }
            }
        }

        if (!string.IsNullOrWhiteSpace(onPageDetail))
        {
            // cap to keep the summary readable
            if (onPageDetail.Length > 1200)
            {
                onPageDetail = onPageDetail[..1200] + " …[truncated]";
            }

            detail += $"{Environment.NewLine}OnPage: {onPageDetail}";
        }

        // MapView.razor/SceneView.razor render this overlay whenever View.ErrorMessage is set, which is how a
        // failed view or widget build reports itself on the page. It is the most direct answer to "the map never
        // rendered", and it is otherwise only visible in a screenshot.
        ILocator viewError = page.Locator(".geoblazor-validation-message");

        if (await viewError.CountAsync() > 0)
        {
            string viewErrorText = (await viewError.First
                .InnerTextAsync(new LocatorInnerTextOptions { Timeout = 5_000 })).Trim();

            if (!string.IsNullOrWhiteSpace(viewErrorText))
            {
                detail += $"{Environment.NewLine}ViewError: "
                    + (viewErrorText.Length > 600 ? viewErrorText[..600] + " …[truncated]" : viewErrorText);
            }
        }

        return detail;
    }

    /// <summary>
    ///     Whether the page this run drove reported the test's outcome as inconclusive. A page that cannot be
    ///     read counts as "not inconclusive": the failure is real until the page says otherwise.
    /// </summary>
    private static async Task<bool> PageReportsInconclusive(IPage page)    {
        try
        {
            // First, so a page that shows the indicator in more than one test class cannot turn this into a
            // strict-mode violation.
            return await page.GetByTestId("inconclusive").First.IsVisibleAsync();
        }
        catch (Exception ex)
        {
            Trace.WriteLine($"Could not read the inconclusive indicator: {ex.Message}", ProcessName.WEB_TEST_ERROR);

            return false;
        }
    }

    private string BuildTestUrl(string testName)
    {
        // Map the enum to its name via a switch of compile-time nameof constants rather than interpolating
        // the enum directly. Interpolation calls Enum.ToString -> EnumInfo.Create, which on every test was
        // throwing BadImageFormatException/CLDB_E_INDEX_NOTFOUND (corrupt enum name metadata in this process).
        // A switch on enum constants compiles to integer comparisons and needs no reflection metadata.
        string renderMode = TestConfig.RenderMode switch
        {
            BlazorMode.Server => nameof(BlazorMode.Server),
            BlazorMode.WebAssembly => nameof(BlazorMode.WebAssembly),
            BlazorMode.Hybrid => nameof(BlazorMode.Hybrid),
            _ => ((int)TestConfig.RenderMode).ToString()
        };

        return $"{TestConfig.TestAppUrl}?testFilter={testName}&renderMode={renderMode}";
    }

    private async Task Setup()
    {
        try
        {
            // Get pool instance and checkout a browser
            var pool = BrowserPool.GetInstance(BrowserType,
                _launchOptions!,
                TestConfig.BrowserPoolSize);

            _pooledBrowser = await pool.CheckoutAsync().ConfigureAwait(false);

            // Create context on the pooled browser
            Context = await NewContextAsync(ContextOptions()).ConfigureAwait(false);
            Context.SetDefaultTimeout(60_000);
        }
        catch (Exception e)
        {
            Trace.WriteLine($"{e.Message}{Environment.NewLine}{e.StackTrace}", ProcessName.WEB_TEST_ERROR);

            // If browser failed during setup, report it to the pool
            if (_pooledBrowser is not null)
            {
                await BrowserPool.GetInstance(BrowserType, _launchOptions!, TestConfig.BrowserPoolSize)
                    .ReportFailedAsync(_pooledBrowser)
                    .ConfigureAwait(false);
                _pooledBrowser = null;
            }

            throw;
        }
    }

    private async Task<IBrowserContext> NewContextAsync(BrowserNewContextOptions? options)
    {
        var context = await _pooledBrowser!.Browser.NewContextAsync(options).ConfigureAwait(false);
        _contexts.Add(context);

        return context;
    }

    private BrowserNewContextOptions ContextOptions()
    {
        return new BrowserNewContextOptions
        {
            BaseURL = TestConfig.TestAppUrl,
            Locale = "en-US",
            ColorScheme = ColorScheme.Light,
            IgnoreHTTPSErrors = true,
            // The ArcGIS Locate widget calls navigator.geolocation, and a headless browser never
            // answers the permission prompt, so the call rejected with a GeolocationPositionError.
            // Grant the permission for every page in the context and pin the position, so the result
            // is the same on every run instead of whatever the machine's location service reports.
            Permissions = ["geolocation"],
            Geolocation = new Geolocation
            {
                // Redlands, California: the location the ArcGIS samples use, inside the extent these
                // tests render.
                Latitude = 34.0556f,
                Longitude = -117.1825f,
                Accuracy = 10
            }
        };
    }

    private (string Messages, string Errors) CheckMessages(string testName)
    {
        StringBuilder messageBuilder = new();
        StringBuilder errorBuilder = new();

        if (_consoleMessages.TryGetValue(testName, out var consoleMessages))
        {
            foreach (var message in consoleMessages)
            {
                messageBuilder.AppendLine(message);
            }
        }

        if (_errorMessages.TryGetValue(testName, out var errorMessages))
        {
            foreach (var message in errorMessages)
            {
                errorBuilder.AppendLine(message);
            }
        }

        return (messageBuilder.ToString(), errorBuilder.ToString());
    }

    // Set up console message logging
    private void HandleConsoleMessage(object? pageObject, IConsoleMessage message)
    {
        IPage page = (IPage)pageObject!;
        Uri uri = new(page.Url);
        string testName = HttpUtility.ParseQueryString(uri.Query)["testFilter"]!;

        // A browser console message carries no URL of its own beyond the page, so "Failed to load resource:"
        // errors are unattributable without the message location. Playwright reports the failing resource as
        // a `URL:line:column` string there, which is the only way to name the 404 the test pages log every run.
        string text = message.Text;

        if (!string.IsNullOrEmpty(message.Location)
            && !text.Contains(message.Location, StringComparison.OrdinalIgnoreCase))
        {
            text = $"{text} [{message.Location}]";
        }

        if (message.Type == "error" || text.Contains("error"))
        {
            if (!_errorMessages.ContainsKey(testName))
            {
                _errorMessages[testName] = [];
            }

            _errorMessages[testName].Add(text);
        }
        else
        {
            if (!_consoleMessages.ContainsKey(testName))
            {
                _consoleMessages[testName] = [];
            }

            _consoleMessages[testName].Add(text);
        }
    }

    private void HandlePageError(object? pageObject, string message)
    {
        IPage page = (IPage)pageObject!;
        Uri uri = new(page.Url);
        string testName = HttpUtility.ParseQueryString(uri.Query)["testFilter"]!.Split('.').Last();

        if (!_errorMessages.ContainsKey(testName))
        {
            _errorMessages[testName] = [];
        }

        _errorMessages[testName].Add(message);
    }

    /// <summary>
    ///     How long a browser test run is given to report an outcome. The in-browser waits for a map or layer view
    ///     give up after ten seconds, except the two label-generator tests that render the six-megabyte USGS
    ///     GeoJSON feed, which allow sixty: this window has to outlast the longest of those waits plus the map
    ///     render and the scheme call that follow it, or the harness cancels a run that would have passed. It is
    ///     not longer than this because each waiting test holds one of the eight pooled browsers, so a long window
    ///     starves the pool on a loaded machine.
    /// </summary>
    private const int BrowserRunWindowSeconds = 120;

    /// <summary>How often the runner's counters are read while a browser test runs.</summary>
    private static readonly TimeSpan CounterPollInterval = TimeSpan.FromMilliseconds(100);

    private static readonly RetryStrategyOptions retryStrategyOptions = new()    {
        BackoffType = DelayBackoffType.Exponential,
        MaxRetryAttempts = 1,
        Delay = TimeSpan.FromSeconds(5),
        OnRetry = args =>
        {
            Trace.WriteLine($"Attempt {args.AttemptNumber + 1} failed. Retrying {args.Context.OperationKey} in {args.RetryDelay.TotalSeconds} seconds.",
                ProcessName.WEB_TEST);

            return ValueTask.CompletedTask;
        }
    };

    private readonly Stopwatch _testStopwatch = new();

    private readonly List<IBrowserContext> _contexts = new();
    private readonly BrowserTypeLaunchOptions? _launchOptions = new()
    {
        Args =
        [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--ignore-certificate-errors",
            "--ignore-gpu-blocklist",
            "--enable-webgl",
            "--enable-webgl2-compute-context",
            "--use-angle=default",
            "--enable-gpu-rasterization",
            "--enable-features=Vulkan",
            "--enable-unsafe-webgpu"
        ]
    };
    private readonly ResiliencePipeline _retryPipeline = new ResiliencePipelineBuilder()
        .AddRetry(retryStrategyOptions)
        .Build();

    private readonly Dictionary<string, List<string>> _consoleMessages = [];
    private readonly Dictionary<string, List<string>> _errorMessages = [];
    private PooledBrowser? _pooledBrowser;
}