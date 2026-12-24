using CliWrap;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Microsoft.Extensions.Configuration.UserSecrets;
using Microsoft.Playwright;
using Microsoft.VisualStudio.TestPlatform.ObjectModel;
using Polly;
using Polly.Retry;
using System.Net;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Xml;
using Utilities;
using DelayBackoffType = Polly.DelayBackoffType;


[assembly: Parallelize(Scope = ExecutionScope.MethodLevel, Workers = 16)]


namespace dymaptic.GeoBlazor.Test.Automation;

[TestClass]
public class TestConfig
{
    public static IConfiguration Configuration = new ConfigurationBuilder()
        .AddJsonFile("appsettings.json", true)
#if DEBUG
        .AddJsonFile("appsettings.Development.json", true)
#else
            .AddJsonFile("appsettings.Production.json", true)
#endif
        .AddUserSecrets<TestConfig>()
        // .env holds local developer defaults, so it must come BEFORE environment variables: a local
        // COVER=false / USE_CONTAINER=false otherwise silently overrode the flags GBTest passes as
        // environment variables, so --cover and --container did nothing.
        .AddDotEnvFile(true, false)
        .AddEnvironmentVariables()
        .AddCommandLine(Environment.GetCommandLineArgs())
        .Build();

    public static readonly string ProjectFolder = Assembly.GetAssembly(typeof(TestConfig))!.Location.Contains("bin")
        ? Assembly.GetAssembly(typeof(TestConfig))!.Location.Split("bin").First().TrimEnd(Path.PathSeparator)
        : Assembly.GetAssembly(typeof(TestConfig))!.Location;


    public static int HttpsPort = Configuration.GetValue("HTTPS_PORT", 9443);
    public static int HttpPort = Configuration.GetValue("HTTP_PORT", 8080);

    public static string TestAppUrl = Configuration.GetValue("WEB_APP_URL", $"https://localhost:{HttpsPort}");
    public static BlazorMode RenderMode { get; private set; }
    public static bool UnitOnly => FilteredTests[ProcessName.WEB_TEST].Count == 0;
    public static bool WebOnly => FilteredTests[ProcessName.CORE_UNIT].Count == 0;

    /// <summary>
    ///     Maximum number of concurrent browser instances in the pool.
    ///     Configurable via BROWSER_POOL_SIZE environment variable.
    ///     Default: 4 for CI environments, 8 for local development.
    /// </summary>
    public static int BrowserPoolSize { get; private set; } = 4;

    /// <summary>
    ///     How long one browser test's page drive gets before its attempt is cancelled. The WebAssembly lane needs
    ///     more than the Server lane: every page downloads and instantiates the .NET runtime and the ArcGIS bundle,
    ///     and a class run drives several pages at once. Measured on 2026-12-03, the five `LayerListWidgetTests`
    ///     took 1m06s to 2m46s wall clock per test in WebAssembly on an idle machine, so a 3-minute cap leaves the
    ///     two slowest almost no headroom and ordinary machine load cancels them; the cancellation is reported as a
    ///     `TaskCanceledException` at `WaitForBrowserRunAsync`, which reads like a product hang.
    ///     Configurable via WEB_TEST_TIMEOUT_MINUTES.
    /// </summary>
    public static TimeSpan WebTestTimeout { get; private set; } = TimeSpan.FromMinutes(3);

    /// <summary>
    ///     Indicates whether the tests are running in a CI environment.
    ///     Used for timeout and pool size configuration.
    /// </summary>
    public static bool IsCI { get; private set; }

    public static ConcurrentDictionary<string, ConcurrentDictionary<string, string>> FailedTests { get; } = new()
    {
        [ProcessName.WEB_TEST] = [],
        [ProcessName.CORE_UNIT] = []
    };

    public static ConcurrentDictionary<string, ConcurrentDictionary<string, string>> InconclusiveTests { get; } = new()
    {
        [ProcessName.WEB_TEST] = [],
        [ProcessName.CORE_UNIT] = []
    };

    public static ConcurrentDictionary<string, ConcurrentDictionary<string, string>> PassedTests { get; } = new()
    {
        [ProcessName.WEB_TEST] = [],
        [ProcessName.CORE_UNIT] = []
    };

    public static ConcurrentDictionary<string, List<TestRecord>> FilteredTests { get; set; } = new()
    {
        [ProcessName.WEB_TEST] = [],
        [ProcessName.CORE_UNIT] = []
    };

    private static string ComposeFilePath => Path.Combine(ProjectFolder, "docker-compose-core.yml");
    private static string CoreUnitTestComposeFilePath => Path.Combine(ProjectFolder, "docker-compose-core-unit.yml");
    private static string TestAppPath => Path.GetFullPath(Path.Combine(ProjectFolder, "..",
        "dymaptic.GeoBlazor.Test.WebApp",
        "dymaptic.GeoBlazor.Test.WebApp",
        "dymaptic.GeoBlazor.Test.WebApp.csproj"));
    private static string TestAppHttpUrl => $"http://localhost:{HttpPort}";
    private static string CoverageFolderPath => Path.Combine(ProjectFolder, "coverage");
    private static string CoverageFilePath =>
        Path.Combine(CoverageFolderPath, $"coverage.{_coverageFileVersion}.{_coverageFormat}");
    private static string UnitCoverageFolderPath => Path.Combine(ProjectFolder, "unit-coverage");
    private static string CoreUnitCoverageFilePath => Path.Combine(UnitCoverageFolderPath,
        $"coverage.core.unit.{_coverageFileVersion}.{_coverageFormat}");

    private static string CoreRepoRoot => Path.GetFullPath(Path.Combine(ProjectFolder, "..", ".."));
    private static string GeoBlazorProjectPath =>
        Path.GetFullPath(Path.Combine(CoreRepoRoot, "src", "dymaptic.GeoBlazor"));

    private static string CoreUnitTestPath => Path.Combine(CoreRepoRoot, "test",
        "dymaptic.GeoBlazor.Test.Unit",
        "dymaptic.GeoBlazor.Test.Unit.csproj");

    private static string LogFilePath => Path.Combine(ProjectFolder, "test-run.log");
    internal static string WebAssemblyClientAppSettingsPath => Path.GetFullPath(Path.Combine(ProjectFolder, "..",
        "dymaptic.GeoBlazor.Test.WebApp",
        "dymaptic.GeoBlazor.Test.WebApp.Client",
        "wwwroot",
        "appsettings.json"));

    public static readonly CancellationTokenSource Cts = new();

    [AssemblyInitialize]
    public static async Task AssemblyInitialize(TestContext testContext)
    {
        fullSuiteStopwatch.Start();
        Trace.Listeners.Add(new ConsoleTraceListener());
        Trace.Listeners.Add(new StringBuilderTraceListener(logBuilders));

        // Truncate any stale prior-run log and stream live, flushed output so a hung run leaves a current artifact.
        try
        {
            _incrementalLogListener = new IncrementalLogFileTraceListener(LogFilePath);
            Trace.Listeners.Add(_incrementalLogListener);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Could not open incremental log file '{LogFilePath}': {ex.Message}");
        }

        Trace.AutoFlush = true;

        if (IsExclusiveLicenseKeyConfigurationTestRun(Environment.GetCommandLineArgs()))
        {
            return;
        }

        // Backstop for exits that skip AssemblyCleanup, such as the forced exit below or a failed initialize.
        // The run's key must not stay in the client's wwwroot.
        AppDomain.CurrentDomain.ProcessExit += (_, _) => RestoreWebAssemblyClientAppSettings();

        // Handle Ctrl-C gracefully
        Console.CancelKeyPress += (sender, e) =>
        {
            e.Cancel = true; // Prevent immediate termination to allow cleanup
            Trace.WriteLine("Ctrl-C detected, initiating shutdown...", ProcessName.TEST_SHUTDOWN);

            _ = Task.Run(AssemblyCleanup);

            int timeoutSeconds = 30;

            while (!_cleanupComplete && (timeoutSeconds > 0))
            {
                Thread.Sleep(1000);
                timeoutSeconds--;
            }

            if (_cleanupComplete)
            {
                Trace.WriteLine("Shutdown complete", ProcessName.TEST_SHUTDOWN);
                Environment.Exit(1);

                return;
            }

            // Trigger cancellation
            if (!Cts.IsCancellationRequested)
            {
                Cts.Cancel();
            }

            if (!gracefulCts.IsCancellationRequested)
            {
                gracefulCts.Cancel();
            }

            _ = Task.Run(async () =>
            {
                // Force exit after timeout if cleanup hangs
                await Task.Delay(15000); // an extra 15 second timeout for cleanup
                Trace.WriteLine("Cleanup timeout - forcing exit", ProcessName.TEST_SHUTDOWN);
                Environment.Exit(1);
            });
        };

        SetupConfiguration();

        if (!IsCI && _showDialog)
        {
            string os = RuntimeInformation.IsOSPlatform(OSPlatform.Windows)
                ? "win"
                : RuntimeInformation.IsOSPlatform(OSPlatform.OSX)
                    ? "osx"
                    : "linux";
            string arch = RuntimeInformation.OSArchitecture.ToString().ToLowerInvariant();

            Utilities.StartConsoleDialog(Path.Combine(CoreRepoRoot, "build-tools", $"{os}-{arch}"),
                "GeoBlazor Unit Tests");
        }

        Trace.WriteLine($"Running tests for {_runConfig} on {_targetFramework}...", ProcessName.TEST_SETUP);

        Trace.WriteLine($"Test Filters: {(_filters is null ? "NONE" : string.Join(", ", _filters))}",
            ProcessName.TEST_SETUP);
        Trace.WriteLine($"Generating Test Coverage Report: {_cover}", ProcessName.TEST_SETUP);
        Trace.WriteLine($"Using Browser Pool Size: {BrowserPoolSize}", ProcessName.TEST_SETUP);
        Trace.WriteLine($"Using Render Mode: {RenderMode}", ProcessName.TEST_SETUP);
        Trace.WriteLine($"Using Container: {_useContainer}", ProcessName.TEST_SETUP);
        Trace.WriteLine($"Docker No-Cache: {_noCache}", ProcessName.TEST_SETUP);
        Trace.WriteLine($"Using HTTPS Port: {HttpsPort}", ProcessName.TEST_SETUP);


        // kill old running test apps and containers
        Task[] cleanupTasks =
        [
            StopContainer(ComposeFilePath),
            StopContainer(CoreUnitTestComposeFilePath),
            KillProcessesByTestPorts()
        ];

        await Task.WhenAll(cleanupTasks);

        List<Task> setupTasks =
        [
            EnsurePlaywrightBrowsersAreInstalled()
        ];

        if (_cover)
        {
            setupTasks.Add(InstallCodeCoverageTools());
        }

        await Task.WhenAll(setupTasks);

        // UNIT TESTS
        if (!WebOnly)
        {
            runTasks.Add(LaunchPipelineTask(ProcessName.CORE_UNIT, LaunchUnitTests));
        }

        // Fire off the Web Browser for main web tests suite
        if (!UnitOnly)
        {
            await LaunchPipelineTask(ProcessName.WEB_APP_SERVER, LaunchWebTests);
        }

        await Task.WhenAll(runTasks);

        Trace.WriteLine($"Assembly Initialization Complete in {fullSuiteStopwatch.Elapsed.Minutes}m {fullSuiteStopwatch.Elapsed.Seconds}s",
            ProcessName.TEST_SETUP);
        _webTestStartTime = DateTime.UtcNow;
    }

    [AssemblyCleanup]
    public static async Task AssemblyCleanup()
    {
        // ensure unit tests have completed
        if (runTasks.Any())
        {
            await Task.WhenAll(runTasks);
        }

        Stopwatch cleanupStopwatch = new();
        cleanupStopwatch.Start();
        DateTime webTestEndTime = DateTime.UtcNow;

        try
        {
            bool isCancelled = Cts.IsCancellationRequested;

            // Dispose browser pool first
            if (BrowserPool.TryGetInstance(out BrowserPool? pool) && pool is not null)
            {
                Trace.WriteLine("Disposing browser pool...", ProcessName.TEST_CLEANUP);

                try
                {
                    using CancellationTokenSource timeoutCts = new(TimeSpan.FromSeconds(isCancelled ? 3 : 10));
                    await pool.DisposeAsync().ConfigureAwait(false);
                    Trace.WriteLine("Browser pool disposed", ProcessName.TEST_CLEANUP);
                }
                catch (Exception ex)
                {
                    Trace.WriteLine($"Browser pool disposal error: {ex.Message}", ProcessName.TEST_CLEANUP);
                }
            }

            if (!isCancelled)
            {
                Cts.CancelAfter(5000);
            }

            if (!gracefulCts.IsCancellationRequested)
            {
                await gracefulCts.CancelAsync();
            }

            // Shorter delay if already cancelled
            await Task.Delay(isCancelled ? 1000 : 5000);

            if (_useContainer)
            {
                if (_cover)
                {
                    List<Task> coverageShutdownTasks =
                    [
                        ShutdownContainerCoverage(ProcessName.WEB_APP_SERVER, ComposeFilePath)
                    ];

                    if (!WebOnly)
                    {
                        coverageShutdownTasks.Add(ShutdownContainerCoverage(ProcessName.CORE_UNIT,
                            CoreUnitTestComposeFilePath));
                    }

                    await Task.WhenAll(coverageShutdownTasks);
                }

                List<Task> appShutdownTasks =
                [
                    StopContainer(ComposeFilePath)
                ];

                if (!WebOnly)
                {
                    appShutdownTasks.Add(StopContainer(CoreUnitTestComposeFilePath));
                }

                await Task.WhenAll(appShutdownTasks);
            }

            await KillProcessesByIds();
            await KillProcessesByTestPorts();

            if (_cover)
            {
                await GenerateCoverageReport();
            }

            cleanupStopwatch.Stop();

            Trace.WriteLine(
                $"Assembly Cleanup Complete in {cleanupStopwatch.Elapsed.Minutes}m {cleanupStopwatch.Elapsed.Seconds}s",
                ProcessName.TEST_CLEANUP);

            fullSuiteStopwatch.Stop();

            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);
            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

            Trace.WriteLine("TEST RUN COMPLETE", ProcessName.FINAL_SUMMARY);

            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);
            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

            Trace.WriteLine($"TIME: {fullSuiteStopwatch.Elapsed.Minutes}m {fullSuiteStopwatch.Elapsed.Seconds}s",
                ProcessName.FINAL_SUMMARY);

            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

            if (!WebOnly)
            {
                AddTestProcessSummary(ProcessName.CORE_UNIT);
                Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);
            }

            // verify that skipped and inconclusive tests were removed from filtered tests
            foreach (KeyValuePair<string, List<TestRecord>> kvp in FilteredTests)
            {
                kvp.Value.RemoveAll(v => InconclusiveTests[kvp.Key].Any(s => s.Key == v.TestName));
            }

            // Tests that were filtered in but never reported a result at all. Non-zero means the suite
            // aborted (e.g. AssemblyInitialize threw because the web app container failed to build),
            // which must never be summarized as a pass just because nothing got far enough to fail.
            int webUnaccountedTestCount = 0;

            if (!UnitOnly)
            {
                int webFailedTestCount = FailedTests[ProcessName.WEB_TEST].Count;
                int webInconclusiveTestCount = InconclusiveTests[ProcessName.WEB_TEST].Count;
                int webTestTotalCount = FilteredTests[ProcessName.WEB_TEST].Count;
                int succeeded = PassedTests[ProcessName.WEB_TEST].Count;
                // Skipped tests are already removed from FilteredTests, so passed + failed must cover it.
                webUnaccountedTestCount = Math.Max(0, webTestTotalCount - succeeded - webFailedTestCount);
                bool webPassed = webFailedTestCount == 0 && webUnaccountedTestCount == 0;

                Trace.WriteLine(
                    $"{ProcessName.WEB_APP_SERVER} SUMMARY: {(webPassed ? "PASSED" : "FAILED!")}",
                    ProcessName.FINAL_SUMMARY);

                Trace.WriteLine($"  total: {webTestTotalCount}", ProcessName.FINAL_SUMMARY);
                Trace.WriteLine($"  failed: {webFailedTestCount}", ProcessName.FINAL_SUMMARY);
                Trace.WriteLine($"  succeeded: {succeeded}", ProcessName.FINAL_SUMMARY);
                Trace.WriteLine($"  skipped: {webInconclusiveTestCount}", ProcessName.FINAL_SUMMARY);

                if (webUnaccountedTestCount > 0)
                {
                    Trace.WriteLine($"  never ran: {webUnaccountedTestCount}", ProcessName.FINAL_SUMMARY);
                    Trace.WriteLine(
                        "  The web test suite did not run to completion. Review the WEB_APP_SERVER / "
                        + "WEB_APP_ERROR output above for the root cause.",
                        ProcessName.FINAL_SUMMARY);
                }

                TimeSpan webTestDuration = webTestEndTime - _webTestStartTime;

                Trace.WriteLine(
                    $"  duration: {webTestDuration.Minutes}m {webTestDuration.Seconds}s {webTestDuration.Milliseconds}ms",
                    ProcessName.FINAL_SUMMARY);
                Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);
            }

            int passed = PassedTests.Values.Sum(v => v.Count);
            int failedCount = FailedTests.Values.Sum(d => d.Count);
            int inconclusive = InconclusiveTests.Values.Sum(v => v.Count);
            // Tests that never ran stay in the denominator so the pass percentage reflects the abort.
            int total = passed + failedCount + webUnaccountedTestCount;

            Trace.WriteLine($"PASSED TESTS: {passed} / {total}", ProcessName.FINAL_SUMMARY);
            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

            if (InconclusiveTests.Values.Sum(v => v.Count) > 0)
            {
                Trace.WriteLine($"INCONCLUSIVE TESTS: {inconclusive}", ProcessName.FINAL_SUMMARY);

                foreach (string inconclusiveTest in InconclusiveTests.Values.SelectMany(v => v.Keys))
                {
                    Trace.WriteLine($"  {inconclusiveTest}", ProcessName.FINAL_SUMMARY);
                }

                Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);
            }

            Trace.WriteLine($"FAILED TESTS: {failedCount}", ProcessName.FINAL_SUMMARY);
            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);
            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

            if (failedCount > 0)
            {
                Trace.WriteLine("FAILED TEST DETAILS:", ProcessName.FINAL_SUMMARY);
                Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

                foreach (KeyValuePair<string, ConcurrentDictionary<string, string>> kvp in FailedTests)
                {
                    string testCategory = kvp.Key.ToUpperInvariant();

                    List<KeyValuePair<string, string>> sortedFailedTests = kvp.Value
                        .OrderBy(d => d.Key)
                        .ToList();

                    for (int i = 0; i < sortedFailedTests.Count; i++)
                    {
                        KeyValuePair<string, string> failedTest = sortedFailedTests[i];

                        if (i > 0)
                        {
                            Trace.WriteLine("------------", ProcessName.FINAL_SUMMARY);
                        }

                        Trace.WriteLine($"  {testCategory} - {failedTest.Key}",
                            ProcessName.FINAL_SUMMARY);

                        try
                        {
                            // Trim off the optional "[timestamp] " prefix the browser logging prepends, but
                            // only when present. A hard Substring(26) previously threw on short messages
                            // (e.g. "Test Failed"), and because the enclosing block has no catch it aborted
                            // the entire FAILED TEST DETAILS section, leaving it blank.
                            string rawError = failedTest.Value ?? string.Empty;
                            string trimmedError = rawError;

                            if (rawError.StartsWith('['))
                            {
                                int closeIndex = rawError.IndexOf("] ", StringComparison.Ordinal);

                                if (closeIndex >= 0)
                                {
                                    trimmedError = rawError[(closeIndex + 2)..];
                                }
                            }

                            foreach (string errorLine in trimmedError.Split(Environment.NewLine))
                            {
                                Trace.WriteLine($"    {errorLine}", ProcessName.FINAL_SUMMARY);
                            }
                        }
                        catch (Exception ex)
                        {
                            Trace.WriteLine($"    (could not format failure detail: {ex.Message})",
                                ProcessName.FINAL_SUMMARY);
                        }
                    }
                }
            }

            Trace.WriteLine("-------------------------------------------------------", ProcessName.FINAL_SUMMARY);

            await BuildLogFile();
        }
        finally
        {
            // After the web app is stopped, and even when the summary above throws.
            RestoreWebAssemblyClientAppSettings();
            _cleanupComplete = true;
        }
    }

    private static async Task LaunchPipelineTask(string taskName, Func<ResilienceContext, ValueTask> task)
    {
        ResilienceContext context = ResilienceContextPool.Shared.Get(
            new ResilienceContextCreationArguments(taskName, null, Cts.Token));
        await appRetryPipeline.ExecuteAsync(task, context);

        ResilienceContextPool.Shared.Return(context);
    }

    private static void SetupConfiguration()
    {
        // Default to Server Mode for compatibility with Code Coverage Tools
        RenderMode = ParseRenderMode(Configuration["RENDER_MODE"]);

        // Resolve the CI flag before ParseFilters, which reads it to drop the tests a CI run skips.
        IsCI = !string.IsNullOrEmpty(Environment.GetEnvironmentVariable("CI"));

        ParseFilters();

        _useContainer = Configuration.GetValue("USE_CONTAINER", false);
        _noCache = Configuration.GetValue("NO_CACHE", false);

        // Configure browser pool size - larger pools improve parallelism
        int defaultPoolSize = IsCI ? 4 : 8; // Doubled from 2/4 to 4/8 for better parallelization
        BrowserPoolSize = Configuration.GetValue("BROWSER_POOL_SIZE", defaultPoolSize);
        Trace.WriteLine($"Browser pool size set to: {BrowserPoolSize} (CI: {IsCI})", ProcessName.TEST_SETUP);

        // One page drive's budget. A WebAssembly page downloads the runtime and the ArcGIS bundle before the test
        // starts, so a parallel class run spends most of a 3-minute Server budget on start-up alone.
        int defaultWebTestTimeoutMinutes = RenderMode == BlazorMode.WebAssembly ? 5 : 3;
        WebTestTimeout = TimeSpan.FromMinutes(
            Configuration.GetValue("WEB_TEST_TIMEOUT_MINUTES", defaultWebTestTimeoutMinutes));
        Trace.WriteLine($"Web test timeout set to: {WebTestTimeout.TotalMinutes} minute(s)", ProcessName.TEST_SETUP);

        if (_cover)
        {
            _coverageFormat = Configuration.GetValue("COVERAGE_FORMAT", "xml");
            _coverageFileVersion = DateTime.Now.ToString("yyyy-MM-dd-HH-mm-ss");
            _reportGenLicenseKey = Configuration["REPORT_GEN_LICENSE_KEY"];
        }

        string? config = Configuration["CONFIGURATION"];

        if (!string.IsNullOrEmpty(config))
        {
            _runConfig = config;
        }

        if (_runConfig is null)
        {
#if DEBUG
            _runConfig = "Debug";
#else
            _runConfig = "Release";
#endif
        }

        _targetFramework ??= Configuration.GetValue("TARGET_FRAMEWORK", "net10.0");
        _showDialog = Configuration.GetValue("SHOW_DIALOG", true);
    }

    /// <summary>
    ///     Reads the RENDER_MODE value that selects the browser lane. An empty value means Server.
    /// </summary>
    /// <remarks>
    ///     An unrecognized value throws instead of falling back to Server: a typo would otherwise report a
    ///     green "WebAssembly" run that never left Server mode. Hybrid is MAUI-only, so the web app cannot
    ///     host it. The switch avoids Enum.Parse for the same reason BuildTestUrl avoids Enum.ToString.
    /// </remarks>
    internal static BlazorMode ParseRenderMode(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return BlazorMode.Server;
        }

        return value.Trim().ToLowerInvariant() switch
        {
            "server" => BlazorMode.Server,
            "webassembly" or "wasm" => BlazorMode.WebAssembly,
            _ => throw new InvalidOperationException(
                $"RENDER_MODE '{value}' is not a browser test lane. Use 'Server' or 'WebAssembly'.")
        };
    }

    private static void ParseFilters()
    {
        string[] envArgs = Environment.GetCommandLineArgs();

        _filters = [];

        if (Configuration.GetValue("GBTEST_MANAGED_FILTER", false))
        {
            string? requestedFilter = Configuration["GBTEST_REQUESTED_FILTER"];
            string? accountingExpression = BrowserTestFilter.GetAccountingExpression(requestedFilter);

            if (accountingExpression is not null)
            {
                _filters.AddRange(accountingExpression.Replace("\\", "").Split('|'));
            }
        }
        else
        {
            for (int i = 0; i < envArgs.Length; i++)
            {
                string arg = envArgs[i];

                if ((arg == "--filter") && (i + 1 < envArgs.Length))
                {
                    _filters.AddRange(envArgs[i + 1].Replace("\\", "").Split('|'));

                    // Microsoft.Test.Platform only accepts a single filter argument
                    break;
                }
            }
        }

        foreach (string filter in _filters)
        {
            ParseFilter(filter);
        }

        bool webOnly = Configuration.GetValue("WEB_ONLY", false);

        if (_filters.Count == 0)
        {
            // GBTest routes the "web" keyword here via WEB_ONLY because MTP would otherwise mis-filter on
            // the literal string "web" (see GBTest.cs). Web-only means launch no unit subprocesses.
            if (webOnly)
            {
                FilteredTests[ProcessName.WEB_TEST] = webTests.ToList();
            }
            else
            {
                FilteredTests[ProcessName.WEB_TEST] = webTests.ToList();
                FilteredTests[ProcessName.CORE_UNIT] = coreUnitTests.ToList();
            }
        }

        if (webOnly)
        {
            FilteredTests[ProcessName.CORE_UNIT].Clear();
        }

        if (FilteredTests.Values.All(v => v.Count == 0))
        {
            throw new InvalidOperationException("No tests found to run. Please check your filters.");
        }


        bool includeAutomationExcluded =
            BrowserTestFilter.IncludesAutomationExcluded(string.Join('|', _filters));

        List<string> automationExcludedTests = FilteredTests[ProcessName.WEB_TEST]
            .Where(t => !WebTestAccounting.IsCounted(t.Categories, IsCI, includeAutomationExcluded))
            .Select(t => t.TestName)
            .ToList();

        FilteredTests[ProcessName.WEB_TEST].RemoveAll(t =>
            !WebTestAccounting.IsCounted(t.Categories, IsCI, includeAutomationExcluded));

        if (automationExcludedTests.Count > 0 && FilteredTests.Values.All(v => v.Count == 0))
        {
            // The request matched tests, and the unattended exclusion removed every one of them. Reporting
            // "no tests found" would send the reader looking for a typo in the filter instead of the
            // category, so name both the tests that were dropped and the filter that selects them again.
            throw new InvalidOperationException(
                $"The requested filter selected {automationExcludedTests.Count} test(s), and all of them are "
                + "marked AutomationExclude, which an unattended run drops: "
                + string.Join(", ", automationExcludedTests)
                + ". Select them deliberately with --filter \"TestCategory~AutomationExclude\".");
        }

        // The unit stages do launch MSTest with the CLI filter TestCategory!~AutomationExclude, so those
        // records must leave the unit denominators.
        FilteredTests[ProcessName.CORE_UNIT]
            .RemoveAll(t => t.Categories.Any(c => c.Contains("AutomationExclude")));

        // In CI, remove CICondition(ConditionMode.Exclude) tests — MSTest silently skips them
        // so they never report as passed, failed, or inconclusive
        if (IsCI)
        {
            FilteredTests[ProcessName.CORE_UNIT].RemoveAll(t => t.Categories.Contains("CIExclude"));
        }

        // Remove custom routing keywords that control TestConfig logic but aren't
        // valid MSTest filter expressions (they'd be interpreted as FullyQualifiedName~keyword)
        _filters.RemoveAll(f => f.ToLower() is "unit" or "web");

        // only run coverage on a full test run, otherwise it overwrites the test coverage from previous runs
        _cover = Configuration.GetValue("COVER", false)
            && _filters.Count == 0
            && !WebOnly && !UnitOnly;

        // remove web-only filters, these are already processed by the running application.
        _filters.RemoveAll(f => f.ToLower() is "core" or "core_");
    }

    private static void ParseFilter(string filter)
    {
        // check for custom filters first
        string lowered = filter.ToLowerInvariant();

        switch (lowered)
        {
            case "web":
                FilteredTests[ProcessName.WEB_TEST] = webTests.ToList();
                return;
            case "unit":
                FilteredTests[ProcessName.CORE_UNIT] = coreUnitTests.ToList();

                return;
            case "core":
            case "core_":
                FilteredTests[ProcessName.CORE_UNIT] = coreUnitTests.ToList();
                FilteredTests[ProcessName.WEB_TEST] = coreWebTests.ToList();

                return;

            default:
            {
                // The expression is MSTest filter syntax, where `|` separates alternatives (already split by the
                // caller) and `&` joins conditions that must all hold. Reading the expression as a single
                // condition made a compound filter such as `FullyQualifiedName~X&TestCategory~Y` a search for the
                // literal string "X&TestCategory~Y", which matched nothing and aborted the whole run with
                // "No tests found to run" even though the test host had discovered the test.
                IEnumerable<TestRecord> matchingWebTests = coreWebTests;
                IEnumerable<TestRecord> matchingUnitTests = coreUnitTests;

                foreach (string condition in filter.Split('&', StringSplitOptions.RemoveEmptyEntries |
                             StringSplitOptions.TrimEntries))
                {
                    (FilterType conditionType, FilterOperator conditionOp, string conditionValue) =
                        ParseCondition(condition);

                    matchingWebTests = ParseTestGroup(matchingWebTests.ToList(), conditionType, conditionOp,
                        conditionValue);
                    matchingUnitTests = ParseTestGroup(matchingUnitTests.ToList(), conditionType, conditionOp,
                        conditionValue);
                }

                // The `|` terms above are separate selections, so a test whose name matches two of them arrives once
                // per term. It reports one result, so it must be counted once: a duplicate inflated the web stage's
                // total past the results it received.
                WebTestAccounting.AddEachTestOnce(FilteredTests[ProcessName.WEB_TEST], matchingWebTests,
                    t => t.TestName);
                WebTestAccounting.AddEachTestOnce(FilteredTests[ProcessName.CORE_UNIT], matchingUnitTests,
                    t => t.TestName);

                break;
            }
        }
    }
    /// <summary>
    ///     Reads one condition of a filter expression, such as <c>FullyQualifiedName~MapViewTests</c>, into the
    ///     field it tests, the operator, and the value it compares against. A condition with no operator is a
    ///     contains search on the fully qualified name.
    /// </summary>
    private static (FilterType Type, FilterOperator Operator, string Value) ParseCondition(string condition)
    {
        Dictionary<string, FilterOperator> operators = new()
        {
            ["~"] = FilterOperator.Contains,
            ["!~"] = FilterOperator.NotContains,
            ["="] = FilterOperator.Equals,
            ["!="] = FilterOperator.NotEquals
        };

        if (operators.Keys
                .OrderByDescending(k => k.Length) // order to check the negative operators first
                .FirstOrDefault(condition.Contains) is { } op)
        {
            string[] split = condition.Split(op);

            return (Enum.Parse<FilterType>(split[0]), operators[op], split[1]);
        }

        return (FilterType.FullyQualifiedName, FilterOperator.Contains, condition);
    }

    private static List<TestRecord> ParseTestGroup(List<TestRecord> tests, FilterType filterType,
        FilterOperator filterOp, string filterValue)
    {
        List<TestRecord> matchingTests = [];

        switch (filterType)
        {
            case FilterType.ClassName:
                foreach (TestRecord test in tests)
                {
                    if (IsMatch(test.ClassName, filterValue, filterOp))
                    {
                        matchingTests.Add(test);
                    }
                }

                break;
            case FilterType.Name:
                foreach (TestRecord test in tests)
                {
                    if (IsMatch(test.MethodName, filterValue, filterOp))
                    {
                        matchingTests.Add(test);
                    }
                }

                break;
            case FilterType.FullyQualifiedName:
                foreach (TestRecord test in tests)
                {
                    if (IsMatch(test.FullyQualifiedName, filterValue, filterOp))
                    {
                        matchingTests.Add(test);
                    }
                }

                break;
            case FilterType.TestCategory:
                foreach (TestRecord test in tests)
                {
                    bool exactMatch = filterOp is FilterOperator.Equals or FilterOperator.NotEquals;
                    bool excludeMatches = filterOp is FilterOperator.NotContains or FilterOperator.NotEquals;

                    if (WebTestAccounting.MatchesCategoryFilter(test.Categories, filterValue, exactMatch,
                            excludeMatches))
                    {
                        matchingTests.Add(test);
                    }
                }

                break;
        }

        return matchingTests;
    }

    private static bool IsMatch(string value, string filterValue, FilterOperator filterOp)
    {
        return filterOp switch
        {
            FilterOperator.Contains => value.Contains(filterValue),
            FilterOperator.NotContains => !value.Contains(filterValue),
            FilterOperator.Equals => value.Equals(filterValue, StringComparison.OrdinalIgnoreCase),
            FilterOperator.NotEquals => !value.Equals(filterValue, StringComparison.OrdinalIgnoreCase),
            _ => throw new ArgumentOutOfRangeException(nameof(filterOp), filterOp, null)
        };
    }

    private static async ValueTask LaunchWebTests(ResilienceContext context)
    {
        webLaunchStopwatch.Start();

        try
        {
            if (_useContainer)
            {
                await StartWebAppContainer(context);
            }
            else
            {
                await StartWebApp(context.CancellationToken);
            }
        }
        catch (Exception ex)
        {
            context.Properties.Set(exceptionKey, $"{ex.Message}{Environment.NewLine}{ex.StackTrace}");

            throw;
        }
        finally
        {
            webLaunchStopwatch.Stop();

            Trace.WriteLine($"Web Tests Server Ready in {webLaunchStopwatch.Elapsed.Minutes}m {webLaunchStopwatch.Elapsed.Seconds}s", ProcessName.WEB_APP_SERVER);
        }
    }

    // Test projects are launched with --no-build (dotnet run / dotnet test), so they must be compiled
    // first. On a clean runner nothing pre-builds them, and the web app and unit-test tasks run in
    // parallel, so building concurrently races on the shared ESBuild lock (AcquireBuildLock exits with
    // code 1). Serialize builds through a semaphore and build each project at most once per run.
    private static readonly SemaphoreSlim buildSemaphore = new(1, 1);
    private static readonly HashSet<string> builtProjects = [];

    private static async Task EnsureTestProjectBuilt(string projectPath, CancellationToken token)
    {
        await buildSemaphore.WaitAsync(token);

        try
        {
            if (!builtProjects.Add(projectPath))
            {
                // Already built this run (e.g. a Polly retry of the same task).
                return;
            }

            string projectName = Path.GetFileNameWithoutExtension(projectPath);
            Trace.WriteLine($"Building {projectName} ({_runConfig})...", ProcessName.TEST_SETUP);

            CommandResult buildResult = await Cli.Wrap("dotnet")
                .WithArguments([
                    "build", projectPath,
                    "-c", _runConfig!,
                    "/p:GenerateXmlComments=false",
                    "/p:GeneratePackage=false",
                    "/p:GenerateDocs=false",
                    "/p:DebugSymbols=true",
                    "/p:DebugType=portable",
                    "/p:UsePackageReferences=false",
                    "/p:ShowScriptDialogs=false"
                ])
                .WithStandardOutputPipe(PipeTarget.ToDelegate(line => Trace.WriteLine(line, ProcessName.TEST_SETUP)))
                .WithStandardErrorPipe(PipeTarget.ToDelegate(line => Trace.WriteLine(line, ProcessName.TEST_SETUP)))
                .WithWorkingDirectory(ProjectFolder)
                .WithValidation(CommandResultValidation.None)
                .ExecuteAsync(token, gracefulCts.Token);

            if (buildResult.ExitCode != 0)
            {
                // Allow a later retry to attempt the build again.
                builtProjects.Remove(projectPath);

                throw new InvalidOperationException(
                    $"Failed to build {projectName} (exit code {buildResult.ExitCode}). "
                    + "See the TEST_SETUP output above for the build error.");
            }
        }
        finally
        {
            buildSemaphore.Release();
        }
    }

    private static async ValueTask LaunchUnitTests(ResilienceContext context)
    {
        Stopwatch unitTestStopwatch = Stopwatch.StartNew();

        try
        {
            if (_useContainer)
            {
                await StartUnitTestContainer(context);
            }
            else
            {
                await RunUnitTests(context);
            }
        }
        catch (Exception ex)
        {
            context.Properties.Set(exceptionKey, $"{ex.Message}{Environment.NewLine}{ex.StackTrace}");

            throw;
        }
        finally
        {
            unitTestStopwatch.Stop();

            Trace.WriteLine(
                $"Tests Complete in {unitTestStopwatch.Elapsed.Minutes}m {unitTestStopwatch.Elapsed.Seconds}s",
                context.OperationKey);
        }
    }

    private static async Task InstallCodeCoverageTools()
    {
        if (!_cover)
        {
            return;
        }

        await Cli.Wrap("dotnet")
            .WithArguments([
                "tool",
                "install",
                "--global",
                "dotnet-coverage"
            ])
            .WithStandardOutputPipe(PipeTarget.ToDelegate(output =>
                Trace.WriteLine(output, ProcessName.CODE_COVERAGE_TOOL_INSTALLATION)))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(output =>
                Trace.WriteLine(output, ProcessName.CODE_COVERAGE_TOOL_INSTALLATION_ERROR)))
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync();

        await Cli.Wrap("dotnet")
            .WithArguments([
                "tool",
                "install",
                "--global",
                "dotnet-reportgenerator-globaltool"
            ])
            .WithStandardOutputPipe(PipeTarget.ToDelegate(output =>
                Trace.WriteLine(output, ProcessName.CODE_COVERAGE_TOOL_INSTALLATION)))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(output =>
                Trace.WriteLine(output, ProcessName.CODE_COVERAGE_TOOL_INSTALLATION_ERROR)))
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync();

        // ensure output directory exists
        Directory.CreateDirectory(Path.Combine(ProjectFolder, "coverage"));
    }

    private static async Task EnsurePlaywrightBrowsersAreInstalled()
    {
        try
        {
            // Use Playwright's built-in installation via Program.Main
            // This is more reliable cross-platform than calling pwsh
            int exitCode = Program.Main(["install"]);

            if (exitCode != 0)
            {
                Trace.WriteLine($"Playwright browser installation returned exit code: {exitCode}",
                    ProcessName.TEST_SETUP);
            }

            await Task.CompletedTask; // Keep method async for consistency
        }
        catch (Exception ex)
        {
            Trace.WriteLine($"Playwright browser installation failed: {ex.Message}", ProcessName.TEST_SETUP);
        }
    }

    private static async ValueTask RunUnitTests(ResilienceContext context)
    {
        string processName = context.OperationKey!;

        string testPath = processName switch
        {
            ProcessName.CORE_UNIT => CoreUnitTestPath,
            _ => throw new ArgumentOutOfRangeException(nameof(processName), processName, null)
        };

        string coverageFilePath = processName switch
        {
            ProcessName.CORE_UNIT => CoreUnitCoverageFilePath,
            _ => throw new ArgumentOutOfRangeException(nameof(processName), processName, null)
        };

        // dotnet test runs below with --no-build, so the unit-test project must be compiled first. On a
        // clean runner nothing else builds it, which previously caused "An error occurred trying to start
        // process .../bin/Release/.../*.Test.Unit ... No such file or directory".
        await EnsureTestProjectBuilt(testPath, context.CancellationToken);

        string cmdLineApp = "dotnet";

        List<string> args =
        [
            "test",
            "--project",
            testPath,
            "--no-build",
            "-c",
            _runConfig!,
            "--output",
            "Detailed",
            "/p:ShowScriptDialogs=false"
        ];

        List<string> filterArgs = [.. _filters ?? [], "TestCategory!~AutomationExclude"];
        string filter = string.Join("&", filterArgs);
        args.Add("--filter");
        args.Add(filter);

        if (_cover)
        {
            Directory.CreateDirectory(UnitCoverageFolderPath);
            cmdLineApp = "dotnet-coverage";
            string dotnetCommand = $"dotnet {string.Join(" ", args)}";

            args =
            [
                "collect",
                "-o", coverageFilePath,
                "-f", _coverageFormat,
                "--include-files", "**/dymaptic.GeoBlazor.dll",
                "--include-files", "**/dymaptic.GeoBlazor.SourceGenerator.dll",
                "--include-files", "**/dymaptic.GeoBlazor.SourceGenerator.Shared.dll",
                "--include-files", "**/dymaptic.GeoBlazor.Analyzers.dll",
                dotnetCommand
            ];
        }

        Dictionary<string, string> failedTests = [];
        Dictionary<string, string> inconclusiveTests = [];
        Dictionary<string, string> passedTests = [];

        bool ioExceptionThrown = false;
        string? ioExceptionMessage = null;

        CommandResult result = await Cli.Wrap(cmdLineApp)
            .WithArguments(args)
            .WithStandardOutputPipe(PipeTarget.ToDelegate(output =>
                TrackUnitTestOutput(output, processName, ref failedTests, ref inconclusiveTests,
                    ref passedTests, ref ioExceptionMessage, ref ioExceptionThrown)))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(output => Trace.WriteLine(output, $"{processName}_ERROR")))
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync(context.CancellationToken, gracefulCts.Token);

        // 0 = Passed
        // 2 = Tests failed, we will catch this in our final summary
        // 8 = No tests ran
        int[] allowedExitCodes = [0, 2, 8];

        if (!allowedExitCodes.Contains(result.ExitCode))
        {
            if (ioExceptionThrown)
            {
                throw new IOException(ioExceptionMessage);
            }

            throw new ProcessExitedException($"{processName} process exited with code {result.ExitCode}");
        }

        if (!FailedTests.ContainsKey(processName))
        {
            FailedTests[processName] = new ConcurrentDictionary<string, string>();
        }

        foreach (KeyValuePair<string, string> failedTest in failedTests)
        {
            FailedTests[processName].TryAdd(failedTest.Key, failedTest.Value);
        }

        foreach (KeyValuePair<string, string> test in inconclusiveTests)
        {
            InconclusiveTests[processName].TryAdd(test.Key, test.Value);
        }

        Trace.WriteLine($"Adding {passedTests.Count} passed tests to total test count", processName);

        foreach (KeyValuePair<string, string> test in passedTests)
        {
            PassedTests[processName].TryAdd(test.Key, test.Value);
        }
    }

    private static async ValueTask StartUnitTestContainer(ResilienceContext context)
    {
        string cmdLineApp = "docker";

        string processName = context.OperationKey!;

        string filePath = processName switch
        {
            ProcessName.CORE_UNIT => CoreUnitTestComposeFilePath,
            _ => throw new ArgumentOutOfRangeException(nameof(processName), processName, null)
        };

        string[] args =
        [
            "compose", "-f", filePath, "up", "-d", "--build"
        ];

        if (_noCache || (context.Properties.TryGetValue(retryAttemptKey, out int retryAttempt) && (retryAttempt > 0)))
        {
            // rebuild without cache when explicitly requested or on retry
            await BuildContainer(filePath, processName, context);
        }

        Trace.WriteLine($"Starting container with: docker {string.Join(" ", args)}", $"CONTAINER_BUILD: {processName}");
        Trace.WriteLine($"Working directory: {ProjectFolder}", $"CONTAINER_BUILD: {processName}");

        if (_cover)
        {
            cmdLineApp = "dotnet-coverage";
            string dockerCommand = $"docker {string.Join(" ", args)}";

            args =
            [
                "collect",
                "--session-id", processName,
                "-o", CoverageFilePath,
                "-f", _coverageFormat,
                dockerCommand
            ];
        }

        Dictionary<string, string> failedTests = [];
        Dictionary<string, string> inconclusiveTests = [];
        Dictionary<string, string> passedTests = [];

        string? ioExceptionMessage = null;
        bool ioExceptionThrown = false;
        string? containerExceptionMessage = null;
        bool containerExceptionThrown = false;
        CancellationTokenSource waitTokenSource = new();

        CancellationTokenSource linkedTokenSource =
            CancellationTokenSource.CreateLinkedTokenSource(context.CancellationToken, waitTokenSource.Token);

        List<string> filterArgs = [.. _filters ?? [], "TestCategory!~AutomationExclude"];
        string filter = string.Join("&", filterArgs);

        StringBuilder containerStderr = new();

        CommandTask<CommandResult> commandTask = Cli.Wrap(cmdLineApp)
            .WithArguments(args)
            .WithEnvironmentVariables(new Dictionary<string, string?>
            {
                ["FILTER"] = filter,
                ["COVER"] = _cover.ToString().ToLower(),
                ["SESSION_ID"] = processName,
                ["COVERAGE_FORMAT"] = _coverageFormat,
                ["COVERAGE_FILE_VERSION"] = _coverageFileVersion,
                ["GEOBLAZOR_CORE_LICENSE_KEY"] = NormalizeLicenseKey(Configuration["GEOBLAZOR_CORE_LICENSE_KEY"]),
                ["GEOBLAZOR_LICENSE_KEY"] = NormalizeLicenseKey(GetProLicenseKey(Configuration))
            })
            .WithStandardOutputPipe(PipeTarget.ToDelegate(output =>
                TrackUnitTestOutput(output, processName, ref failedTests, ref inconclusiveTests,
                    ref passedTests, ref ioExceptionMessage, ref ioExceptionThrown,
                    waitTokenSource)))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(line =>
            {
                containerStderr.AppendLine(line);
                Trace.WriteLine(line, processName);

                if (line.Contains("ERROR:"))
                {
                    containerExceptionMessage = line;
                    containerExceptionThrown = true;
                    waitTokenSource.Cancel();
                }
            }))
            .WithWorkingDirectory(ProjectFolder)
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync(linkedTokenSource.Token, gracefulCts.Token);

        ObserveContainerStartTask(commandTask, containerStderr, waitTokenSource, message =>
        {
            containerExceptionMessage = message;
            containerExceptionThrown = true;
        });

        string containerName = processName switch
        {
            ProcessName.CORE_UNIT => "gb-core-unit-core-unit-1",
            _ => throw new ArgumentException("Invalid process name", nameof(processName))
        };

        try
        {
            if (ioExceptionThrown)
            {
                throw new IOException(ioExceptionMessage);
            }

            if (containerExceptionThrown)
            {
                throw new ContainerException(containerExceptionMessage!);
            }

            await WaitForDockerContainer(processName, containerName, waitTokenSource.Token);

            if (ioExceptionThrown)
            {
                throw new IOException(ioExceptionMessage);
            }

            if (containerExceptionThrown)
            {
                throw new ContainerException(containerExceptionMessage!);
            }

            await Cli.Wrap("docker")
                .WithArguments(["container", "logs", "--follow", "--details", containerName])
                .WithStandardOutputPipe(PipeTarget.ToDelegate(output =>
                    TrackUnitTestOutput(output, processName, ref failedTests, ref inconclusiveTests,
                        ref passedTests, ref ioExceptionMessage, ref ioExceptionThrown,
                        waitTokenSource)))
                .WithStandardErrorPipe(PipeTarget.ToDelegate(output => Trace.WriteLine(output, processName)))
                .ExecuteAsync(context.CancellationToken, gracefulCts.Token);
        }
        catch (Exception)
        {
            if (ioExceptionThrown)
            {
                throw new IOException(ioExceptionMessage);
            }

            if (containerExceptionThrown)
            {
                throw new ContainerException(containerExceptionMessage!);
            }

            throw;
        }

        if (!FailedTests.ContainsKey(processName))
        {
            FailedTests[processName] = new ConcurrentDictionary<string, string>();
        }

        foreach (KeyValuePair<string, string> failedTest in failedTests)
        {
            FailedTests[processName].TryAdd(failedTest.Key, failedTest.Value);
        }

        foreach (KeyValuePair<string, string> test in inconclusiveTests)
        {
            InconclusiveTests[processName].TryAdd(test.Key, test.Value);
        }

        Trace.WriteLine($"Adding {passedTests.Count} passed tests to total test count", processName);

        foreach (KeyValuePair<string, string> test in passedTests)
        {
            PassedTests[processName].TryAdd(test.Key, test.Value);
        }
    }

    private static void TrackUnitTestOutput(string output, string processName,
        ref Dictionary<string, string> failedTests, ref Dictionary<string, string> inconclusiveTests,
        ref Dictionary<string, string> passedTests, ref string? ioExceptionMessage,
        ref bool ioExceptionThrown, CancellationTokenSource? waitTokenSource = null)
    {
        string trimmedLine = output.Trim();

        if (trimmedLine.Contains("The process cannot access the file")
            || trimmedLine.Contains("The \"UpdateExternallyDefinedStaticWebAssets\" task failed unexpectedly.")
            || trimmedLine.Contains("No file exists for the asset at either location"))
        {
            ioExceptionMessage = trimmedLine;
            ioExceptionThrown = true;
            waitTokenSource?.Cancel();
        }

        if (trimmedLine.StartsWith("failed ", StringComparison.OrdinalIgnoreCase))
        {
            string testName = trimmedLine.Split(" ")[1];
            failedTests.TryAdd(testName, output);
        }
        else if (trimmedLine.StartsWith("inconclusive ", StringComparison.OrdinalIgnoreCase))
        {
            string testName = trimmedLine.Split(" ")[1];
            inconclusiveTests.TryAdd(testName, output);
        }
        else if (trimmedLine.StartsWith("passed ", StringComparison.OrdinalIgnoreCase))
        {
            string testName = trimmedLine.Split(" ")[1];
            passedTests.TryAdd(testName, output);
        }

        Trace.WriteLine(output, processName);
    }

    private static async Task StartWebApp(CancellationToken token)
    {
        string? licenseKey = GetConfiguredWebAppLicenseKey(Configuration, false);

        // The key is optional on V5 (D5). A missing key is no longer fatal: the validator writes one console
        // message and the application keeps running, so the suite can exercise the no-key path directly.
        using IDisposable? licenseConfiguration = licenseKey is null
            ? null
            : ConfigureGeoBlazorLicenseKeysInProjectGraph(TestAppPath, licenseKey);

        // The web app reads the ArcGIS API key from configuration key "ArcGISApiKey"; without it the basemap
        // never loads and the render tests fail. CI provides it as the ARCGIS_API_KEY env var, but nothing
        // injected it into the web app (only the license was), so the app fell back to the placeholder in
        // appsettings.Development.json. Pass it through as the "ArcGISApiKey" env var, which ASP.NET maps onto
        // that config key and which overrides appsettings regardless of environment.
        string? apiKey = Configuration["ARCGIS_API_KEY"];

        // In both lanes: a WebAssembly run that was killed outright skips every restore hook, and a Server run
        // would otherwise build the key it left behind into the app.
        DeleteStaleClientAppSettings(WebAssemblyClientAppSettingsPath);

        if (RenderMode == BlazorMode.WebAssembly)
        {
            // Must precede the build: the client only fetches settings files listed in its boot manifest.
            ConfigureWebAssemblyClientForRun(apiKey, licenseKey);
        }

        // The web app is launched with --no-build, so a clean runner needs this build before launch.
        await EnsureTestProjectBuilt(TestAppPath, token);

        string cmdLineApp = "dotnet";

        string[] args =
        [
            // -c must precede "--" so it sets the run/build configuration: with --no-build, dotnet run
            // looks for the app under bin/<config>/, and without an explicit -c it defaults to Debug and
            // fails to find the Release build produced by EnsureTestProjectBuilt ("No such file").
            "run", "--no-build", "-c", _runConfig!, "--project", TestAppPath,
            "--urls", $"{TestAppUrl};{TestAppHttpUrl}",
            "--", "-c", _runConfig!,
            "/p:GenerateXmlComments=false",
            "/p:GeneratePackage=false",
            "/p:GenerateDocs=false",
            "/p:DebugSymbols=true",
            "/p:DebugType=portable",
            "/p:UsePackageReferences=false",
            "/p:ShowScriptDialogs=false",
            "-v:d"
        ];

        if (_cover)
        {
            cmdLineApp = "dotnet-coverage";

            // Join the dotnet run command into a single string for dotnet-coverage
            string dotnetCommand = $"dotnet {string.Join(" ", args)}";

            // Include GeoBlazor assemblies for coverage
            args =
            [
                "collect",
                "-o", CoverageFilePath,
                "-f", _coverageFormat,
                "--include-files", "**/dymaptic.GeoBlazor.dll",
                dotnetCommand
            ];
        }

        Trace.WriteLine($"Starting test app: {cmdLineApp} {string.Join(" ", args)}", ProcessName.WEB_APP_SERVER);

        bool ioExceptionThrown = false;
        string? ioExceptionMessage = null;

        CommandTask<CommandResult> commandTask = Cli.Wrap(cmdLineApp)
            .WithArguments(args)
            .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
            {
                if (line.Contains("The process cannot access the file")
                    || line.Contains("The \"UpdateExternallyDefinedStaticWebAssets\" task failed unexpectedly.")
                    || line.Contains("No file exists for the asset at either location"))
                {
                    ioExceptionMessage = line;
                    ioExceptionThrown = true;
                }

                Trace.WriteLine(line, ProcessName.WEB_APP_SERVER);
            }))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(line =>
                Trace.WriteLine(line, ProcessName.WEB_APP_ERROR)))
            .WithWorkingDirectory(ProjectFolder)
            .WithEnvironmentVariables(new Dictionary<string, string?>
            {
                // Static web assets are only served when the app runs in Development or from published
                // output. `dotnet run` cannot apply the launch profile, because launchSettings.json carries
                // JSON comments, so without this the app boots in Production and `_framework/blazor.web.js`
                // 404s, which leaves the page rendered but never interactive.
                ["ASPNETCORE_ENVIRONMENT"] = "Development",
                ["ArcGISApiKey"] = apiKey,
                ["GeoBlazor__LicenseKey"] = licenseKey,
                ["GEOBLAZOR_CORE_LICENSE_KEY"] = licenseKey
            })
            .ExecuteAsync(token, gracefulCts.Token);

        processIds.Add(commandTask.ProcessId);
        // Track the web-app process so WaitForHttpResponse can fail fast if it exits before becoming
        // reachable, instead of polling for the full timeout. (Previously this was only set in the
        // container path, so a crash in the non-container path went undetected until the 15m timeout.)
        _webTestProcessId = commandTask.ProcessId;

        try
        {
            await WaitForHttpResponse();
        }
        catch (Exception)
        {
            if (ioExceptionThrown)
            {
                throw new IOException(ioExceptionMessage);
            }

            throw;
        }
    }

    private static async Task StartWebAppContainer(ResilienceContext context)
    {
        await EnsureNoStaleWebAppContainer();

        string cmdLineApp = "docker";

        string[] args =
        [
            "compose", "-f", ComposeFilePath, "up", "-d", "--build"
        ];

        if (_noCache || (context.Properties.TryGetValue(retryAttemptKey, out int retryAttempt) && (retryAttempt > 0)))
        {
            // rebuild without cache when explicitly requested or on retry
            await BuildContainer(ComposeFilePath, ProcessName.WEB_APP_SERVER, context);
        }

        Trace.WriteLine($"Starting container with: docker {string.Join(" ", args)}", ProcessName.WEB_APP_SERVER);
        Trace.WriteLine($"Working directory: {ProjectFolder}", ProcessName.WEB_APP_SERVER);

        if (_cover)
        {
            cmdLineApp = "dotnet-coverage";
            string dockerCommand = $"docker {string.Join(" ", args)}";

            args =
            [
                "collect",
                "--session-id", ProcessName.WEB_APP_SERVER,
                "-o", CoverageFilePath,
                "-f", _coverageFormat,
                dockerCommand
            ];
        }

        CancellationTokenSource waitTokenSource = new();

        CancellationTokenSource linkedTokenSource =
            CancellationTokenSource.CreateLinkedTokenSource(context.CancellationToken, waitTokenSource.Token);

        _webAppContainerExceptionThrown = false;
        _webAppContainerExceptionMessage = null;

        StringBuilder containerStderr = new();

        CommandTask<CommandResult> commandTask = Cli.Wrap(cmdLineApp)
            .WithArguments(args)
            .WithEnvironmentVariables(new Dictionary<string, string?>
            {
                ["HTTP_PORT"] = HttpPort.ToString(),
                ["HTTPS_PORT"] = HttpsPort.ToString(),
                ["COVER"] = _cover.ToString().ToLower(),
                ["SESSION_ID"] = ProcessName.WEB_APP_SERVER,
                ["COVERAGE_FORMAT"] = _coverageFormat,
                ["COVERAGE_FILE_VERSION"] = _coverageFileVersion,
                ["GEOBLAZOR_CORE_LICENSE_KEY"] = NormalizeLicenseKey(Configuration["GEOBLAZOR_CORE_LICENSE_KEY"]),
                ["GEOBLAZOR_LICENSE_KEY"] = NormalizeLicenseKey(GetProLicenseKey(Configuration))
            })
            .WithStandardOutputPipe(PipeTarget.ToDelegate(line => Trace.WriteLine(line, ProcessName.WEB_APP_SERVER)))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(line =>
            {
                containerStderr.AppendLine(line);
                Trace.WriteLine(line, ProcessName.WEB_APP_ERROR);

                if (line.Contains("ERROR:"))
                {
                    _webAppContainerExceptionMessage = line;
                    _webAppContainerExceptionThrown = true;
                    waitTokenSource.Cancel();
                }
            }))
            .WithWorkingDirectory(ProjectFolder)
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync(linkedTokenSource.Token, gracefulCts.Token);

        processIds.Add(commandTask.ProcessId);
        _webTestProcessId = commandTask.ProcessId;

        ObserveContainerStartTask(commandTask, containerStderr, waitTokenSource, message =>
        {
            _webAppContainerExceptionMessage = message;
            _webAppContainerExceptionThrown = true;
        });

        if (_webAppContainerExceptionThrown)
        {
            throw new ContainerException(_webAppContainerExceptionMessage!);
        }

        await WaitForHttpResponse();
    }

    // `docker compose up -d --build` below is launched without being awaited, and WaitForHttpResponse only
    // polls the app URL - so a container left behind by an earlier run (a killed session, a crash before
    // TEST_CLEANUP) answers immediately and the entire suite runs against stale code while the new image is
    // still building. Observed 2026-08-12: two runs reproduced an already-fixed failure byte-for-byte against
    // an image built 40 minutes earlier, because the old container still held the port.
    private static async Task EnsureNoStaleWebAppContainer()
    {
        if (!await IsTestAppResponding())
        {
            return;
        }

        Trace.WriteLine($"A server is already responding at {TestAppHttpUrl} before this run built its "
            + "container. Removing it so the tests cannot silently run against previously built code.",
            ProcessName.WEB_APP_SERVER);

        await ComposeDown(ComposeFilePath, ProcessName.WEB_APP_SERVER);

        if (await IsTestAppResponding())
        {
            // `compose down` only owns containers from this compose project. Anything else on the port - a
            // locally-run Test.WebApp, a different stack - would be tested in place of the code being built,
            // so fail loudly instead of producing a result that describes the wrong binary.
            throw new ContainerException($"Something is still serving {TestAppHttpUrl} after "
                + "'docker compose down'. Stopping the run, because it would have tested that process instead "
                + "of the code just built. Stop whatever is holding the port (a locally-run Test.WebApp, or "
                + "another compose stack) and start the run again.");
        }
    }

    /// <summary>
    /// True when anything answers on the test app's port. Any HTTP reply counts, including an error status:
    /// the question is whether the port is occupied, not whether the app behind it is healthy.
    /// </summary>
    private static async Task<bool> IsTestAppResponding()
    {
        HttpClientHandler handler = new()
        {
            ServerCertificateCustomValidationCallback =
                HttpClientHandler.DangerousAcceptAnyServerCertificateValidator
        };

        using HttpClient httpClient = new(handler) { Timeout = TimeSpan.FromSeconds(2) };

        try
        {
            using HttpResponseMessage response = await httpClient.GetAsync(TestAppHttpUrl);

            return true;
        }
        catch (Exception)
        {
            return false;
        }
    }

    private static async Task ComposeDown(string composeFilePath, string processName)
    {
        string[] args = ["compose", "-f", composeFilePath, "down", "--remove-orphans"];

        Trace.WriteLine($"Removing stale container with: docker {string.Join(" ", args)}", processName);

        await Cli.Wrap("docker")
            .WithArguments(args)
            // HTTP_PORT/HTTPS_PORT must be present or compose aborts interpolating the service definition.
            .WithEnvironmentVariables(new Dictionary<string, string?>
            {
                ["HTTP_PORT"] = HttpPort.ToString(),
                ["HTTPS_PORT"] = HttpsPort.ToString(),
                ["COVER"] = _cover.ToString().ToLower(),
                ["SESSION_ID"] = processName,
                ["COVERAGE_FORMAT"] = _coverageFormat,
                ["COVERAGE_FILE_VERSION"] = _coverageFileVersion,
                ["GEOBLAZOR_CORE_LICENSE_KEY"] = NormalizeLicenseKey(Configuration["GEOBLAZOR_CORE_LICENSE_KEY"]),
                ["GEOBLAZOR_LICENSE_KEY"] = NormalizeLicenseKey(GetProLicenseKey(Configuration))
            })
            .WithStandardOutputPipe(PipeTarget.ToDelegate(line => Trace.WriteLine(line, processName)))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(line => Trace.WriteLine(line, processName)))
            .WithWorkingDirectory(ProjectFolder)
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync();
    }

    private static async Task BuildContainer(string filePath, string processName, ResilienceContext context)
    {
        string cmdLineApp = "docker";

        List<string> args = ["compose", "-f", filePath, "build"];

        // Only force --no-cache when explicitly requested (NO_CACHE=true); BuildKit content-hashes COPY layers otherwise.
        if (_noCache)
        {
            args.Add("--no-cache");
        }

        Trace.WriteLine($"Re-building container with: docker {string.Join(" ", args)}",
            $"CONTAINER_BUILD: {processName}");
        Trace.WriteLine($"Working directory: {ProjectFolder}", $"CONTAINER_BUILD: {processName}");

        CancellationTokenSource waitTokenSource = new();

        CancellationTokenSource linkedTokenSource =
            CancellationTokenSource.CreateLinkedTokenSource(context.CancellationToken, waitTokenSource.Token);

        _webAppContainerExceptionThrown = false;
        _webAppContainerExceptionMessage = null;

        StringBuilder buildStderr = new();

        CommandResult result = await Cli.Wrap(cmdLineApp)
            .WithArguments(args)
            .WithEnvironmentVariables(new Dictionary<string, string?>
            {
                ["HTTP_PORT"] = HttpPort.ToString(),
                ["HTTPS_PORT"] = HttpsPort.ToString(),
                ["COVER"] = _cover.ToString().ToLower(),
                ["SESSION_ID"] = processName,
                ["COVERAGE_FORMAT"] = _coverageFormat,
                ["COVERAGE_FILE_VERSION"] = _coverageFileVersion,
                ["GEOBLAZOR_CORE_LICENSE_KEY"] = NormalizeLicenseKey(Configuration["GEOBLAZOR_CORE_LICENSE_KEY"]),
                ["GEOBLAZOR_LICENSE_KEY"] = NormalizeLicenseKey(GetProLicenseKey(Configuration))
            })
            .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
                Trace.WriteLine(line, $"CONTAINER_BUILD: {processName}")))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(line =>
            {
                buildStderr.AppendLine(line);
                Trace.WriteLine(line, $"CONTAINER_BUILD: {processName}");

                if (line.Contains("ERROR:"))
                {
                    _webAppContainerExceptionMessage = line;
                    _webAppContainerExceptionThrown = true;
                    waitTokenSource.Cancel();
                }
            }))
            .WithWorkingDirectory(ProjectFolder)
            .WithValidation(CommandResultValidation.None)
            .ExecuteAsync(linkedTokenSource.Token, gracefulCts.Token);

        if (!_webAppContainerExceptionThrown && !gracefulCts.IsCancellationRequested && result.ExitCode != 0)
        {
            string stderr = buildStderr.ToString().Trim();
            _webAppContainerExceptionMessage =
                stderr.Length > 0 ? stderr : $"docker compose build exited with code {result.ExitCode}";
            _webAppContainerExceptionThrown = true;
        }

        if (_webAppContainerExceptionThrown)
        {
            throw new ContainerException(_webAppContainerExceptionMessage!);
        }
    }

    private static async Task ShutdownContainerCoverage(string processName, string composeFilePath)
    {
        // Get the container name from the compose file
        string containerName = processName switch
        {
            ProcessName.WEB_APP_SERVER when composeFilePath.EndsWith("core.yml") => "geoblazor-core-tests-test-app-1",
            ProcessName.CORE_UNIT => "gb-core-unit-core-unit-1",
            _ => throw new ArgumentException("Invalid process name", nameof(processName))
        };

        try
        {
            Trace.WriteLine($"Shutting down coverage collection in container: {containerName}",
                ProcessName.CODE_COVERAGE);

            // Call dotnet-coverage shutdown inside the container to gracefully write coverage data
            await Cli.Wrap("docker")
                .WithArguments($"exec {containerName} /tools/dotnet-coverage shutdown geoblazor-coverage")
                .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
                    Trace.WriteLine(line, ProcessName.CODE_COVERAGE)))
                .WithValidation(CommandResultValidation.None)
                .ExecuteAsync();

            // Give time for coverage file to be written
            await Task.Delay(3000);
            Trace.WriteLine("Coverage shutdown command completed", ProcessName.CODE_COVERAGE);
        }
        catch
        {
            // ignore, these just clutter the output
        }
    }

    private static async Task StopContainer(string composeFilePath)
    {
        try
        {
            Trace.WriteLine($"Stopping container with: docker compose -f {composeFilePath} down",
                ProcessName.TEST_CLEANUP);

            await Cli.Wrap("docker")
                .WithArguments($"compose -f \"{composeFilePath}\" down")
                .WithValidation(CommandResultValidation.None)
                .WithStandardOutputPipe(PipeTarget.ToDelegate(line => Trace.WriteLine(line, ProcessName.TEST_CLEANUP)))
                .ExecuteAsync(Cts.Token);
        }
        catch
        {
            // ignore, these just clutter the output
        }
    }

    private static async Task WaitForHttpResponse()
    {
        // Configure HttpClient to ignore SSL certificate errors (for self-signed certs in Docker)
        HttpClientHandler handler = new()
        {
            ServerCertificateCustomValidationCallback =
                HttpClientHandler.DangerousAcceptAnyServerCertificateValidator
        };
        using HttpClient httpClient = new(handler);

        // worst-case scenario for docker build is ~ 6 minutes
        // set this to 60 seconds * 15 = 15 minutes
        double maxMinutes = 15.0;
        int maxAttempts = (int)(60 * maxMinutes);

        Exception? lastException = null;
        Process? testProcess = null;

        for (int i = 1; i <= maxAttempts; i++)
        {
            try
            {
                if (i % 10 == 0)
                {
                    double minutes = i / 60.0;

                    Trace.WriteLine(
                        $"Waiting for Test Site at {TestAppHttpUrl}. {minutes:N2} out of max {maxMinutes:N2} minutes...",
                        ProcessName.WEB_APP_SERVER);
                }

                HttpResponseMessage response =
                    await httpClient.GetAsync(TestAppHttpUrl, Cts.Token);

                if (response.IsSuccessStatusCode ||
                    response.StatusCode is >= (HttpStatusCode)300 and < (HttpStatusCode)400)
                {
                    Trace.WriteLine($"Test Site is ready! Status: {response.StatusCode}", ProcessName.WEB_APP_SERVER);

                    return;
                }
            }
            catch (Exception ex)
            {
                // Log the exception for debugging SSL/connection issues
                lastException = ex;
            }

            if (_webAppContainerExceptionThrown)
            {
                throw new ContainerException(_webAppContainerExceptionMessage!);
            }

            if (testProcess is null && _webTestProcessId is not null)
            {
                try
                {
                    testProcess = Process.GetProcessById(_webTestProcessId.Value);
                }
                catch (ArgumentException)
                {
                    // process is not running yet/anymore, keep waiting
                }
            }

            if (testProcess is not null && testProcess.HasExited)
            {
                int? exitCode = null;

                try
                {
                    exitCode = testProcess.ExitCode;
                }
                catch
                {
                    // ignore - the container building process can exit silently and all is fine
                }

                // Read ExitCode defensively above, but throw outside the catch so a genuine non-zero
                // exit actually propagates. (Previously the throw was inside the try and the bare catch
                // swallowed it, so a crashed web app was never surfaced and the poll ran to timeout.)
                if (exitCode is not null and not 0)
                {
                    throw new ProcessExitedException(
                        $"Test web app process exited with code {exitCode} before becoming reachable. "
                        + "See the WEB_APP_SERVER / WEB_APP_ERROR output above for the cause.");
                }
            }

            await Task.Delay(1000, Cts.Token);
        }

        throw new ProcessExitedException("Test page was not reachable within the allotted time frame", lastException);
    }

    // Observes the `docker compose up` task; on a genuine non-zero exit (not a graceful Ctrl-C),
    // records the buffered stderr and cancels the readiness wait so failures surface within ~1 second.
    private static void ObserveContainerStartTask(CommandTask<CommandResult> commandTask,
        StringBuilder stderrBuffer, CancellationTokenSource waitTokenSource, Action<string> onFailure)
    {
        _ = commandTask.Task.ContinueWith(task =>
        {
            if (gracefulCts.IsCancellationRequested || task.IsCanceled)
            {
                return;
            }

            if (task.IsFaulted || (task.Status == TaskStatus.RanToCompletion && task.Result.ExitCode != 0))
            {
                int? exitCode = task.Status == TaskStatus.RanToCompletion ? task.Result.ExitCode : null;
                string stderr = stderrBuffer.ToString().Trim();
                string message = stderr.Length > 0
                    ? stderr
                    : $"docker compose up exited with code {exitCode?.ToString() ?? "unknown"}";
                onFailure(message);

                if (!waitTokenSource.IsCancellationRequested)
                {
                    waitTokenSource.Cancel();
                }
            }
        }, TaskScheduler.Default);
    }

    private static async Task WaitForDockerContainer(string processName, string containerName,
        CancellationToken cancellationToken)
    {
        // worst-case scenario for docker build is ~ 6 minutes
        // set this to 60 seconds * 15 = 15 minutes
        double maxMinutes = 15.0;
        int maxAttempts = (int)(60 * maxMinutes);

        Exception? lastException = null;

        string[] listArgs = ["container", "ls"];
        bool isRunning = false;

        for (int i = 1; i <= maxAttempts; i++)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                return;
            }

            try
            {
                if (i % 10 == 0)
                {
                    double minutes = i / 60.0;

                    Trace.WriteLine(
                        $"Waiting for Test Container {containerName}. {minutes:N2} out of max {maxMinutes:N2} minutes...",
                        $"CONTAINER_BUILD: {processName}");
                }

                await Cli.Wrap("docker")
                    .WithArguments(listArgs)
                    .WithValidation(CommandResultValidation.None)
                    .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
                    {
                        if (line.Contains(containerName))
                        {
                            Trace.WriteLine($"Container {containerName} is running", $"CONTAINER_BUILD: {processName}");
                            isRunning = true;
                        }
                    }))
                    .ExecuteAsync(Cts.Token);

                if (isRunning)
                {
                    Trace.WriteLine($"Test Container {containerName} is ready!", $"CONTAINER_BUILD: {processName}");

                    return;
                }
            }
            catch (Exception ex)
            {
                // Log the exception for debugging SSL/connection issues
                lastException = ex;
            }

            await Task.Delay(1000, Cts.Token);
        }

        throw new ProcessExitedException(
            $"{processName} Docker Container was not reachable within the allotted time frame", lastException);
    }

    private static async Task KillProcessesByIds()
    {
        foreach (int processId in processIds)
        {
            Process? process = null;

            try
            {
                Trace.WriteLine($"Sending 'exit' to process {processId}...", ProcessName.TEST_CLEANUP);
                process = Process.GetProcessById(processId);

                if (_useContainer)
                {
                    await process.StandardInput.WriteLineAsync("exit");
                    await Task.Delay(5000);
                }
            }
            catch
            {
                // ignore, these just clutter the output
            }

            try
            {
                if (process is not null && !process.HasExited)
                {
                    Trace.WriteLine($"Killing process {processId}...", ProcessName.TEST_CLEANUP);
                    process.Kill();
                }
            }
            catch
            {
                // ignore, these just clutter the output
            }
        }
    }

    private static async Task KillProcessesByTestPorts()
    {
        try
        {
            Trace.WriteLine($"Killing any remaining processes holding HTTPS port {HttpsPort}",
                ProcessName.TEST_CLEANUP);

            if (OperatingSystem.IsWindows())
            {
                string[] arguments =
                [
                    "-NoProfile", "-ExecutionPolicy", "ByPass", "-Command",
                    "{",
                    "Get-NetTCPConnection", "-LocalPort", HttpsPort.ToString(), "-State", "Listen",
                    "|", "Select-Object", "-ExpandProperty", "OwningProcess",
                    "|", "ForEach-Object",
                    "{",
                    "Stop-Process", "-Id", "$_", "-Force",
                    "}",
                    "}"
                ];

                // Use PowerShell for more reliable Windows port killing
                await Cli.Wrap("pwsh")
                    .WithArguments(arguments)
                    .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
                        Trace.WriteLine(line, ProcessName.TEST_CLEANUP)))
                    .WithValidation(CommandResultValidation.None)
                    .ExecuteAsync();
            }
            else
            {
                await Cli.Wrap("/bin/bash")
                    .WithArguments([
                        "-c",
                        $"lsof -i:{HttpsPort} | awk '{{if(NR>1)print $2}}' | xargs -t -r kill -9"
                    ])
                    .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
                        Trace.WriteLine(line, ProcessName.TEST_CLEANUP)))
                    .WithValidation(CommandResultValidation.None)
                    .ExecuteAsync();
            }
        }
        catch
        {
            // ignore, these just clutter the test output
        }
    }

    private static async Task GenerateCoverageReport()
    {
        string reportDir = Path.Combine(ProjectFolder, "coverage-report");
        string historyDir = Path.Combine(ProjectFolder, "history");

        if (!File.Exists(CoverageFilePath))
        {
            Trace.WriteLine($"Coverage file not found: {CoverageFilePath}", ProcessName.CODE_COVERAGE_ERROR);

            return;
        }

        try
        {
            Trace.WriteLine("Generating coverage report...", ProcessName.CODE_COVERAGE_REPORT);

            List<string> assemblyFilters =
            [
                "+dymaptic.GeoBlazor.dll",
                "+dymaptic.GeoBlazor.SourceGenerator.dll",
                "+dymaptic.GeoBlazor.SourceGenerator.Shared.dll",
                "+dymaptic.GeoBlazor.Analyzers.dll"
            ];

            List<string> sourceDirs = [GeoBlazorProjectPath];

            List<string> args =
            [
                $"-reports:{CoverageFilePath};{CoreUnitCoverageFilePath}",
                $"-targetdir:{reportDir}",
                "-reporttypes:Html;TextSummary;Badges",
                $"-historydir:{historyDir}",

                // Include only GeoBlazor assemblies, exclude everything else
                $"-assemblyfilters:{string.Join(";", assemblyFilters)}",
                $"-sourcedirs:{string.Join(";", sourceDirs)}"
            ];

            if (!string.IsNullOrEmpty(_reportGenLicenseKey))
            {
                args.Add($"-license:{_reportGenLicenseKey}");
            }

            await Cli.Wrap("reportgenerator")
                .WithArguments(args)
                .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
                    Trace.WriteLine(line, ProcessName.CODE_COVERAGE_REPORT)))
                .WithStandardErrorPipe(PipeTarget.ToDelegate(line =>
                    Trace.WriteLine(line, ProcessName.CODE_COVERAGE_REPORT_ERROR)))
                .WithValidation(CommandResultValidation.None)
                .ExecuteAsync();

            string textSummaryPath = Path.Combine(reportDir, "Summary.txt");
            string webReportPath = Path.Combine(reportDir, "index.html");

            if (File.Exists(textSummaryPath))
            {
                Trace.WriteLine(await File.ReadAllTextAsync(textSummaryPath),
                    ProcessName.CODE_COVERAGE_REPORT);
                Trace.WriteLine($"Full report at [Coverage Report]({webReportPath})", ProcessName.CODE_COVERAGE_REPORT);
            }

            // copy the badge image to the repo root
            string lineBadgePath = Path.Combine(reportDir, "badge_linecoverage.svg");
            string methodBadgePath = Path.Combine(reportDir, "badge_methodcoverage.svg");
            string fullMethodBadgePath = Path.Combine(reportDir, "badge_fullmethodcoverage.svg");

            File.Copy(lineBadgePath, Path.Combine(CoreRepoRoot, "badge_linecoverage.svg"), true);
            File.Copy(methodBadgePath, Path.Combine(CoreRepoRoot, "badge_methodcoverage.svg"), true);
            File.Copy(fullMethodBadgePath, Path.Combine(CoreRepoRoot, "badge_fullmethodcoverage.svg"), true);
            File.Copy(lineBadgePath, Path.Combine(GeoBlazorProjectPath, "badge_linecoverage.svg"), true);
            File.Copy(methodBadgePath, Path.Combine(GeoBlazorProjectPath, "badge_methodcoverage.svg"), true);
            File.Copy(fullMethodBadgePath, Path.Combine(GeoBlazorProjectPath, "badge_fullmethodcoverage.svg"), true);
        }
        catch (Exception ex)
        {
            Trace.WriteLine($"Failed to generate coverage report: {ex.Message}", ProcessName.CODE_COVERAGE_ERROR);
        }
    }

    private static void AddTestProcessSummary(string processName)
    {
        if (!logBuilders.TryGetValue(processName, out Dictionary<DateTime, string>? coreUnitLog))
        {
            return;
        }

        bool summaryStarted = false;

        foreach (KeyValuePair<DateTime, string> log in coreUnitLog.OrderBy(kv => kv.Key))
        {
            if (log.Value.Contains("Test run summary"))
            {
                summaryStarted = true;
                bool passed = log.Value.Contains("Passed", StringComparison.OrdinalIgnoreCase);
                string line = passed ? $"{processName} SUMMARY: PASSED" : $"{processName} SUMMARY: FAILED";
                Trace.WriteLine(line, ProcessName.FINAL_SUMMARY);

                continue;
            }

            if (summaryStarted)
            {
                Trace.WriteLine(log.Value, ProcessName.FINAL_SUMMARY);
            }
        }
    }

    private static async Task BuildLogFile()
    {
        StringBuilder sb = new();

        foreach ((string processName, Dictionary<DateTime, string> logEntries)
            in logBuilders.OrderBy(kv => ProcessName.OrderedList.IndexOf(kv.Key)))
        {
            foreach (KeyValuePair<DateTime, string> entry in logEntries.OrderBy(kv => kv.Key))
            {
                sb.AppendLine($"[{entry.Key.ToString("u")}] {processName}: {entry.Value}");
            }
        }

        // Release the incremental file handle so the grouped/FINAL_SUMMARY overwrite below isn't blocked.
        if (_incrementalLogListener is not null)
        {
            Trace.Listeners.Remove(_incrementalLogListener);
            _incrementalLogListener.Flush();
            _incrementalLogListener.Dispose();
            _incrementalLogListener = null;
        }

        await File.WriteAllTextAsync(LogFilePath, sb.ToString());
    }

    /// <summary>
    ///     Returns the registration or license key configured for the web app, or null when none is set.
    ///     A missing key is not an error: GeoBlazor runs without one and only asks the developer to register.
    /// </summary>
    public static string? GetConfiguredWebAppLicenseKey(IConfiguration configuration, bool proAvailable)
    {
        string variableName = proAvailable ? "GEOBLAZOR_LICENSE_KEY" : "GEOBLAZOR_CORE_LICENSE_KEY";

        return NormalizeLicenseKey(proAvailable
            ? GetProLicenseKey(configuration)
            : configuration[variableName]);
    }

    /// <summary>
    ///     The Pro key is GEOBLAZOR_LICENSE_KEY in CI and Docker, but developers' .env files name it
    ///     GEOBLAZOR_PRO_LICENSE_KEY, so either is accepted. The child processes still receive it as
    ///     GEOBLAZOR_LICENSE_KEY.
    /// </summary>
    internal static string? GetProLicenseKey(IConfiguration configuration)
    {
        string? key = configuration["GEOBLAZOR_LICENSE_KEY"];

        return string.IsNullOrWhiteSpace(key) ? configuration["GEOBLAZOR_PRO_LICENSE_KEY"] : key;
    }

    internal static bool IsExclusiveLicenseKeyConfigurationTestRun(IReadOnlyList<string> arguments)
    {
        string? filter = null;

        for (int i = 0; i < arguments.Count; i++)
        {
            string? currentFilter = null;

            if (string.Equals(arguments[i], "--filter", StringComparison.Ordinal) && (i + 1 < arguments.Count))
            {
                currentFilter = arguments[++i];
            }
            else if (arguments[i].StartsWith("--filter=", StringComparison.Ordinal))
            {
                currentFilter = arguments[i]["--filter=".Length..];
            }

            if (currentFilter is null)
            {
                continue;
            }

            if (filter is not null)
            {
                return false;
            }

            filter = currentFilter.Trim('"');
        }

        return string.Equals(filter, $"ClassName={nameof(LicenseKeyConfigurationTests)}", StringComparison.Ordinal)
            || string.Equals(filter, $"FullyQualifiedName~{nameof(LicenseKeyConfigurationTests)}",
                StringComparison.Ordinal);
    }

    internal static IDisposable ConfigureGeoBlazorLicenseKeysInProjectGraph(string projectFilePath, string licenseKey,
        Func<string, string>? secretsPathResolver = null)
    {
        Func<string, string> resolveSecretsPath = secretsPathResolver ?? PathHelper.GetSecretsPathFromSecretsId;
        List<RestorableFile> secretsFiles = [];
        HashSet<string> configuredPaths = new(StringComparer.OrdinalIgnoreCase);

        try
        {
            foreach (string currentProjectPath in EnumerateProjectReferenceGraph(projectFilePath))
            {
                XmlDocument projectDoc = new();
                projectDoc.Load(currentProjectPath);

                string? userSecretsId = projectDoc.SelectSingleNode("//PropertyGroup/UserSecretsId")?.InnerText;

                if (string.IsNullOrWhiteSpace(userSecretsId))
                {
                    continue;
                }

                string secretsPath = resolveSecretsPath(userSecretsId.Trim());

                if (!configuredPaths.Add(secretsPath))
                {
                    continue;
                }

                RestorableFile restorableFile = RestorableFile.Capture(secretsPath);
                secretsFiles.Add(restorableFile);
                SetGeoBlazorLicenseKey(secretsPath, licenseKey);
            }

            if (secretsFiles.Count == 0)
            {
                throw new InvalidOperationException(
                    $"The test project graph rooted at '{projectFilePath}' must define UserSecretsId for build-time license validation.");
            }

            return new FileRestorationScope(secretsFiles);
        }
        catch (Exception configurationException)
        {
            try
            {
                RestoreFiles(secretsFiles);
            }
            catch (Exception restorationException)
            {
                throw new AggregateException("License configuration failed and its prior state could not be restored.",
                    configurationException, restorationException);
            }

            throw;
        }
    }

    private static IEnumerable<string> EnumerateProjectReferenceGraph(string projectFilePath)
    {
        Stack<string> pendingProjects = new();
        HashSet<string> visitedProjects = new(StringComparer.OrdinalIgnoreCase);
        pendingProjects.Push(Path.GetFullPath(projectFilePath));

        while (pendingProjects.TryPop(out string? currentProjectPath))
        {
            if (!visitedProjects.Add(currentProjectPath))
            {
                continue;
            }

            yield return currentProjectPath;

            XmlDocument projectDoc = new();
            projectDoc.Load(currentProjectPath);
            string projectDirectory = Path.GetDirectoryName(currentProjectPath)
                ?? throw new InvalidOperationException($"The project path '{currentProjectPath}' has no parent directory.");

            XmlNodeList? referenceNodes = projectDoc.SelectNodes("//ProjectReference/@Include");

            if (referenceNodes is null)
            {
                continue;
            }

            foreach (XmlNode referenceNode in referenceNodes)
            {
                string referencePath = referenceNode.InnerText;

                if (string.IsNullOrWhiteSpace(referencePath) || referencePath.Contains("$(", StringComparison.Ordinal))
                {
                    continue;
                }

                string resolvedPath = Path.GetFullPath(referencePath, projectDirectory);

                if (File.Exists(resolvedPath))
                {
                    pendingProjects.Push(resolvedPath);
                }
            }
        }
    }

    private static void RestoreFiles(IReadOnlyList<RestorableFile> files)
    {
        List<Exception> exceptions = [];

        for (int i = files.Count - 1; i >= 0; i--)
        {
            try
            {
                files[i].Restore();
            }
            catch (Exception ex)
            {
                exceptions.Add(ex);
            }
        }

        if (exceptions.Count > 0)
        {
            throw new AggregateException("One or more user-secrets files could not be restored.", exceptions);
        }
    }

    internal static void SetGeoBlazorLicenseKey(string filePath, string licenseKey)
    {
        string? directoryPath = Path.GetDirectoryName(filePath);

        if (string.IsNullOrWhiteSpace(directoryPath))
        {
            throw new InvalidOperationException("The user-secrets file path has no parent directory.");
        }

        Directory.CreateDirectory(directoryPath);

        JsonObject root = ReadJsonObject(filePath, "user-secrets");

        root.Remove("GeoBlazor:LicenseKey");

        if (root["GeoBlazor"] is not null and not JsonObject)
        {
            throw new InvalidOperationException("The GeoBlazor user-secrets value must be a JSON object.");
        }

        JsonObject geoBlazor = root["GeoBlazor"] as JsonObject ?? new JsonObject();
        geoBlazor["LicenseKey"] = licenseKey;
        root["GeoBlazor"] = geoBlazor;

        WriteJsonAtomically(filePath, root);
    }

    /// <summary>
    ///     Writes the ArcGIS API key, and the license key when there is one, into the WebAssembly client's
    ///     <c>wwwroot/appsettings.json</c> for the length of a run, and returns the scope that puts the file back.
    /// </summary>
    /// <remarks>
    ///     The client cannot see the server's configuration: it reads only the settings files in its own
    ///     <c>wwwroot</c>, and only those that were present when it was built, because the boot manifest lists
    ///     them. So the file is written before the build and kept until the run ends, since a non-published app
    ///     serves it straight from the source folder. Any existing file is merged into, then restored byte for
    ///     byte. A file that still carries <see cref="ClientAppSettingsMarker"/> was left by a run that was
    ///     killed before it could restore, so it is deleted rather than captured as the developer's own.
    /// </remarks>
    internal static IDisposable ConfigureWebAssemblyClientAppSettings(string filePath, string apiKey,
        string? licenseKey)
    {
        if (string.IsNullOrWhiteSpace(apiKey))
        {
            throw new InvalidOperationException(
                "ARCGIS_API_KEY is required for the WebAssembly lane: the client has no other source for it, "
                + "and every map test would time out on a basemap 401.");
        }

        DeleteStaleClientAppSettings(filePath);
        RestorableFile original = RestorableFile.Capture(filePath);

        try
        {
            string? directoryPath = Path.GetDirectoryName(filePath)
                ?? throw new InvalidOperationException("The client settings path has no parent directory.");
            Directory.CreateDirectory(directoryPath);

            JsonObject root = ReadJsonObject(filePath, "client appsettings");
            root[ClientAppSettingsMarker] = "Written by the browser test harness for one run; it restores this file.";
            root["ArcGISApiKey"] = apiKey;

            if (!string.IsNullOrWhiteSpace(licenseKey))
            {
                if (root["GeoBlazor"] is not null and not JsonObject)
                {
                    throw new InvalidOperationException("The client's GeoBlazor setting must be a JSON object.");
                }

                JsonObject geoBlazor = root["GeoBlazor"] as JsonObject ?? new JsonObject();
                geoBlazor["LicenseKey"] = licenseKey;
                root["GeoBlazor"] = geoBlazor;
            }

            WriteJsonAtomically(filePath, root);

            return new FileRestorationScope([original]);
        }
        catch (Exception configurationException)
        {
            try
            {
                original.Restore();
            }
            catch (Exception restorationException)
            {
                throw new AggregateException(
                    "Client settings configuration failed and its prior state could not be restored.",
                    configurationException, restorationException);
            }

            throw;
        }
    }

    /// <summary>
    ///     Returns true when Git ignores the path, false when it would track it, and null when Git cannot say
    ///     (no Git on the path, or the path is outside a repository).
    /// </summary>
    internal static bool? IsGitIgnored(string filePath)
    {
        // Git needs an existing working directory inside the repository, and the file's own folder (wwwroot)
        // is usually absent until the harness creates it.
        string? workingDirectory = Path.GetDirectoryName(Path.GetFullPath(filePath));

        while (workingDirectory is not null && !Directory.Exists(workingDirectory))
        {
            workingDirectory = Path.GetDirectoryName(workingDirectory);
        }

        try
        {
            using Process process = Process.Start(new ProcessStartInfo("git")
            {
                ArgumentList = { "check-ignore", "-q", filePath },
                WorkingDirectory = workingDirectory ?? Directory.GetCurrentDirectory(),
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false
            })!;
            process.WaitForExit(TimeSpan.FromSeconds(30));

            return process.ExitCode switch
            {
                0 => true,
                1 => false,
                _ => null
            };
        }
        catch (Exception ex) when (ex is Win32Exception or InvalidOperationException)
        {
            return null;
        }
    }

    private static void ConfigureWebAssemblyClientForRun(string? apiKey, string? licenseKey)
    {
        // LaunchWebTests runs inside the Polly retry. Capturing again on a retry would record this run's own
        // key file as the developer's original and leave it behind at cleanup.
        if (_clientAppSettingsScope is not null)
        {
            return;
        }

        // The checkout's .gitignore covers **/wwwroot/appsettings.json. Refuse to put a key in a file that
        // Git would offer to commit; a null answer (no Git) cannot prove either way, so it only warns.
        switch (IsGitIgnored(WebAssemblyClientAppSettingsPath))
        {
            case false:
                throw new InvalidOperationException(
                    $"{WebAssemblyClientAppSettingsPath} is not gitignored, so the harness will not write the "
                    + "ArcGIS API key into it. Restore the **/wwwroot/appsettings.json entry in .gitignore.");
            case null:
                Trace.WriteLine("Could not confirm with Git that the client settings file is ignored.",
                    ProcessName.TEST_SETUP);

                break;
        }

        _clientAppSettingsScope = ConfigureWebAssemblyClientAppSettings(WebAssemblyClientAppSettingsPath,
            apiKey ?? string.Empty, licenseKey);

        // Never log the key itself, only where it went.
        Trace.WriteLine($"Wrote the WebAssembly client's settings for this run: {WebAssemblyClientAppSettingsPath}",
            ProcessName.TEST_SETUP);
    }

    private static void RestoreWebAssemblyClientAppSettings()
    {
        IDisposable? scope = Interlocked.Exchange(ref _clientAppSettingsScope, null);

        if (scope is null)
        {
            return;
        }

        try
        {
            scope.Dispose();
            Trace.WriteLine("Restored the WebAssembly client's settings file.", ProcessName.TEST_CLEANUP);
        }
        catch (Exception ex)
        {
            Trace.WriteLine($"Could not restore {WebAssemblyClientAppSettingsPath}: {ex.Message}. "
                + "Delete it by hand; it holds the ArcGIS API key.", ProcessName.TEST_CLEANUP);
        }
    }

    private static void DeleteStaleClientAppSettings(string filePath)
    {
        if (!File.Exists(filePath))
        {
            return;
        }

        try
        {
            if (JsonNode.Parse(File.ReadAllText(filePath)) is JsonObject existing
                && existing.ContainsKey(ClientAppSettingsMarker))
            {
                File.Delete(filePath);
            }
        }
        catch (JsonException)
        {
            // Not ours to judge; ReadJsonObject reports the invalid JSON.
        }
    }

    private static JsonObject ReadJsonObject(string filePath, string description)
    {
        try
        {
            string json = File.Exists(filePath) ? File.ReadAllText(filePath) : "{}";

            return JsonNode.Parse(string.IsNullOrWhiteSpace(json) ? "{}" : json) as JsonObject
                ?? throw new InvalidOperationException($"The {description} file must contain a JSON object.");
        }
        catch (JsonException ex)
        {
            throw new InvalidOperationException($"The {description} file contains invalid JSON.", ex);
        }
    }

    private static void WriteJsonAtomically(string filePath, JsonObject root)
    {
        string temporaryPath = $"{filePath}.{Guid.NewGuid():N}.tmp";

        try
        {
            File.WriteAllText(temporaryPath, root.ToJsonString(new JsonSerializerOptions { WriteIndented = true }));
            File.Move(temporaryPath, filePath, true);
        }
        finally
        {
            if (File.Exists(temporaryPath))
            {
                File.Delete(temporaryPath);
            }
        }
    }

    private sealed class FileRestorationScope(IReadOnlyList<RestorableFile> files) : IDisposable
    {
        private bool _disposed;

        public void Dispose()
        {
            if (_disposed)
            {
                return;
            }

            _disposed = true;
            RestoreFiles(files);
        }
    }

    private sealed class RestorableFile(string filePath, bool existed, byte[]? contents)
    {
        public static RestorableFile Capture(string filePath)
        {
            bool existed = File.Exists(filePath);
            return new RestorableFile(filePath, existed, existed ? File.ReadAllBytes(filePath) : null);
        }

        public void Restore()
        {
            if (!existed)
            {
                File.Delete(filePath);
                return;
            }

            string temporaryPath = $"{filePath}.{Guid.NewGuid():N}.tmp";

            try
            {
                File.WriteAllBytes(temporaryPath, contents!);
                File.Move(temporaryPath, filePath, true);
            }
            finally
            {
                if (File.Exists(temporaryPath))
                {
                    File.Delete(temporaryPath);
                }
            }
        }
    }

    private static string? NormalizeLicenseKey(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return value;
        }

        string normalized = value.Trim();

        if ((normalized.Length > 1) && (normalized[0] == '"') && (normalized[^1] == '"'))
        {
            normalized = normalized[1..^1];
        }

        return normalized
            .Replace("\\u002B", "+", StringComparison.OrdinalIgnoreCase)
            .Replace("\\u002F", "/", StringComparison.OrdinalIgnoreCase)
            .Replace("\\u003D", "=", StringComparison.OrdinalIgnoreCase);
    }

    private static List<TestRecord> AnalyzeUnitTests(string projectPath)
    {
        List<TestRecord> tests = [];
        string directoryPath = Path.GetDirectoryName(projectPath)!;

        if (!Directory.Exists(directoryPath))
        {
            return tests;
        }

        string[] files = Directory.GetFiles(directoryPath, "*.cs", SearchOption.AllDirectories);

        foreach (string file in files)
        {
            string text = File.ReadAllText(file);
            SyntaxTree tree = CSharpSyntaxTree.ParseText(text);
            SyntaxNode root = tree.GetRoot();

            BaseNamespaceDeclarationSyntax? namespaceDeclarationSyntax = root
                .DescendantNodes()
                .OfType<BaseNamespaceDeclarationSyntax>()
                .FirstOrDefault();

            ClassDeclarationSyntax? classDeclaration = root
                .DescendantNodes()
                .OfType<ClassDeclarationSyntax>()
                .FirstOrDefault();

            if (namespaceDeclarationSyntax is null
                || classDeclaration is null
                || classDeclaration.AttributeLists
                    .SelectMany(a => a.Attributes)
                    .All(a => a.Name.ToString() != "TestClass"))
            {
                continue;
            }

            string nameSpace = namespaceDeclarationSyntax.Name.ToString();
            string className = classDeclaration.Identifier.Text;

            string[] classCategories = classDeclaration.AttributeLists
                .SelectMany(a => a.Attributes)
                .Where(a => a.Name.ToString() == "TestCategory")
                .SelectMany(a => a.ArgumentList!.Arguments)
                .Select(ag => ag.FullSpan.ToString())
                .ToArray();

            tests.AddRange(classDeclaration
                .DescendantNodes()
                .OfType<MethodDeclarationSyntax>()
                .Where(m => m.AttributeLists
                    .SelectMany(a => a.Attributes)
                    .Any(a => a.Name.ToString() is "TestMethod" or "DataTestMethod"))
                .Select(m =>
                    new TestRecord($"{className}.{m.Identifier.Text}", nameSpace, className, m.Identifier.Text,
                        m.AttributeLists
                            .SelectMany(a => a.Attributes)
                            .Where(a => a.Name.ToString() == "TestCategory")
                            .SelectMany(a => a.ArgumentList!.Arguments)
                            .Select(ag => ag.FullSpan.ToString())
                            .Concat(classCategories)
                            .ToArray())));
        }

        return tests;
    }

    private static readonly Stopwatch fullSuiteStopwatch = new();
    private static readonly Stopwatch webLaunchStopwatch = new();
    private static readonly List<Task> runTasks = [];

    private static readonly RetryStrategyOptions appRetryStrategyOptions = new()
    {
        BackoffType = DelayBackoffType.Exponential,
        MaxRetryAttempts = 3,
        Delay = TimeSpan.FromSeconds(5),
        ShouldHandle = new PredicateBuilder()
            .Handle<IOException>()
            .Handle<ProcessExitedException>()
            .Handle<ContainerException>(),
        OnRetry = context =>
        {
            Trace.WriteLine($"Attempt #{context.AttemptNumber + 1} for task failed with exception {context.Context.Properties.GetValue(exceptionKey, "")}. Retrying...",
                context.Context.OperationKey);
            context.Context.Properties.Set(retryAttemptKey, context.AttemptNumber);

            return ValueTask.CompletedTask;
        }
    };
    private static readonly ResiliencePipeline appRetryPipeline = new ResiliencePipelineBuilder()
        .AddRetry(appRetryStrategyOptions)
        .Build();
    private static readonly CancellationTokenSource gracefulCts = new();
    private static readonly Dictionary<string, Dictionary<DateTime, string>> logBuilders = [];
    private static IncrementalLogFileTraceListener? _incrementalLogListener;
    private static readonly Type[] testClasses = typeof(GeoBlazorTestClass).Assembly.GetTypes()
        .Where(t => t.IsSubclassOf(typeof(GeoBlazorTestClass)))
        .ToArray();
    private static readonly List<TestRecord> webTests = testClasses
        .SelectMany(t => t.GetMethods(BindingFlags.Instance | BindingFlags.Public |
                BindingFlags.DeclaredOnly)
            .Where(m => m.GetCustomAttribute<TestMethodAttribute>() is not null)
            .Select(m => new TestRecord(m.TestName(), t.Namespace!, t.Name, m.Name,
                t.GetCustomAttributes<TestCategoryAttribute>()
                    .SelectMany(ca => ca.TestCategories)
                    .Concat(m.GetCustomAttributes<TestCategoryAttribute>()
                        .SelectMany(ma => ma.TestCategories))
                    .Concat(HasCIExclude(m) || HasCIExclude(t) ? ["CIExclude"] : [])
                    .ToArray())))
        .ToList();
    private static readonly List<TestRecord> coreWebTests = webTests
        .Where(t => t.ClassName.StartsWith("CORE_"))
        .ToList();

    private static readonly List<TestRecord> coreUnitTests = AnalyzeUnitTests(CoreUnitTestPath);
    private static readonly List<int> processIds = [];

    private static bool HasCIExclude(MemberInfo member) =>
        member.CustomAttributes.Any(a =>
            a.AttributeType.Name == "CIConditionAttribute"
            && a.ConstructorArguments.Any(arg =>
                arg.Value is int val && Enum.GetName(arg.ArgumentType, val) == "Exclude"));

    private static readonly ResiliencePropertyKey<int> retryAttemptKey = new("RetryAttempt");
    private static readonly ResiliencePropertyKey<string?> exceptionKey = new("Exception");

    private static string? _runConfig;
    private static string? _targetFramework;
    private static int? _webTestProcessId;
    private static DateTime _webTestStartTime;
    private static bool _useContainer;
    private static bool _noCache;
    private static bool _cover;
    private static bool _showDialog;
    private static bool _cleanupComplete;
    private static bool _webAppContainerExceptionThrown;
    private static string? _webAppContainerExceptionMessage;
    private static string _coverageFormat = string.Empty;
    private static string _coverageFileVersion = string.Empty;
    private static string? _reportGenLicenseKey;
    private static List<string>? _filters;
    private static IDisposable? _clientAppSettingsScope;

    /// <summary>
    ///     A property the harness adds to the client settings file it writes, so a later run can recognize a
    ///     file that a killed run never restored.
    /// </summary>
    internal const string ClientAppSettingsMarker = "GeoBlazorTestHarness";

    private enum FilterOperator
    {
        Contains,
        NotContains,
        Equals,
        NotEquals
    }

    private enum FilterType
    {
        FullyQualifiedName,
        Name,
        ClassName,
        Priority,
        TestCategory
    }
}

internal class ContainerException(string message) : Exception(message);

internal static class ProcessName
{
    public static readonly string[] OrderedList =
    {
        TEST_SETUP,
        PRE_BUILD,
        CODE_COVERAGE_TOOL_INSTALLATION,
        WEB_APP_SERVER,
        WEB_TEST,
        CORE_UNIT,
        CODE_COVERAGE,
        CODE_COVERAGE_REPORT,
        TEST_CLEANUP,
        TEST_SHUTDOWN,
        FINAL_SUMMARY
    };
    public const string TEST_SETUP = "TEST_SETUP";
    public const string PRE_BUILD = "PRE_BUILD";
    public const string CODE_COVERAGE_TOOL_INSTALLATION = "CODE_COVERAGE_TOOL_INSTALLATION";
    public const string WEB_APP_SERVER = "WEB_APP_SERVER";
    public const string WEB_TEST = "WEB_TEST";
    public const string CORE_UNIT = "CORE_UNIT";
    public const string CODE_COVERAGE = "CODE_COVERAGE";
    public const string CODE_COVERAGE_REPORT = "CODE_COVERAGE_REPORT";
    public const string TEST_CLEANUP = "TEST_CLEANUP";
    public const string TEST_SHUTDOWN = "TEST_SHUTDOWN";
    public const string FINAL_SUMMARY = "FINAL_SUMMARY";
    public const string PRE_BUILD_ERROR = "PRE_BUILD_ERROR";
    public const string CODE_COVERAGE_TOOL_INSTALLATION_ERROR = "CODE_COVERAGE_TOOL_INSTALLATION_ERROR";
    public const string WEB_APP_ERROR = "WEB_APP_ERROR";
    public const string WEB_TEST_ERROR = "WEB_TEST_ERROR";
    public const string CODE_COVERAGE_ERROR = "CODE_COVERAGE_ERROR";
    public const string CODE_COVERAGE_REPORT_ERROR = "CODE_COVERAGE_REPORT_ERROR";
}

public record TestRecord(string TestName, string Namespace, string ClassName, string MethodName,
    string[] Categories)
{
    public string FullyQualifiedName => $"{Namespace}.{TestName}";
}
