#!/usr/bin/env dotnet

#:package CliWrap@3.10.0
#:project ../utilities/Utilities.csproj

// GBTest.cs - GeoBlazor Test Runner
// Runs the GeoBlazor Core automation test project via `dotnet run`.
// Supports configuration, test filtering, code coverage, and container execution.
//
// Usage: dotnet ./build-scripts/GBTest.cs [options]
//
// Options:
//   -h, --help             Show this help message and exit
//   -c, --configuration    Build configuration (default: Release)
//   -f, --filter           Test filter expression passed to dotnet test
//   -p, --percentage       Percentage of tests that must pass to be counted as successful (default 100%)
//   -r, --render-mode      Browser lane: Server (default) or WebAssembly (sets RENDER_MODE)
//       --cover            Enable code coverage collection (sets COVER=true)
//       --container        Run tests in a container (sets USE_CONTAINER=true)
//       --no-cache         Force Docker to rebuild containers without cache
//       --dialog           Force the source-generator progress popup on
//       --no-dialog        Force the source-generator progress popup off (default when output is redirected)

using CliWrap;
using System.Text.RegularExpressions;
using Utilities;


// Default option values
bool cover = false;
bool container = false;
bool noCache = false;
string config = "Release";
string? filter = null;
int percentage = 100;

// Null leaves RENDER_MODE to the environment or .env, which TestConfig reads (default Server).
string? renderMode = null;

// Whether to show the source-generator progress popup (Terminal.app on macOS, etc.).
// Default: show it only when running interactively. When output is redirected — as it is
// under Claude Code, CI, or `... | tee build.log` — the popup's tail window holds the
// output pipe open, so the caller never sees the run finish until the popup is closed by
// hand. Detecting a redirected stream lets a human still get the live popup while
// automation does not hang. Override explicitly with --dialog / --no-dialog.
bool showDialog = !Console.IsOutputRedirected;

// Parse command-line arguments
for (int i = 0; i < args.Length; i++)
{
    switch (args[i].ToLowerInvariant())
    {
        case "-h":
        case "--help":
            Console.WriteLine("""
                              GBTest - GeoBlazor Test Runner

                              Usage: dotnet ./build-scripts/GBTest.cs [options]

                              Options:
                                -h, --help             Show this help message and exit
                                -c, --configuration    Build configuration (default: Release)
                                -f, --filter           Test filter expression passed to dotnet test
                                -p, --percentage       Percentage of tests that must pass to be counted as successful (default 100%)
                                -r, --render-mode      Browser lane: Server (default) or WebAssembly (sets RENDER_MODE)
                                    --cover            Enable code coverage collection (sets COVER=true)
                                    --container        Run tests in a container (sets USE_CONTAINER=true)
                                    --no-cache         Force Docker to rebuild containers without cache
                                    --dialog           Force the source-generator progress popup on
                                    --no-dialog        Force the source-generator progress popup off (default when output is redirected)

                              Examples:
                                dotnet ./build-scripts/GBTest.cs
                                dotnet ./build-scripts/GBTest.cs -c Debug
                                dotnet ./build-scripts/GBTest.cs --filter "FullyQualifiedName~MapView"
                                dotnet ./build-scripts/GBTest.cs --filter web --no-dialog
                                dotnet ./build-scripts/GBTest.cs --filter web --render-mode WebAssembly --no-dialog
                                dotnet ./build-scripts/GBTest.cs --filter "TestCategory~AutomationExclude"
                                dotnet ./build-scripts/GBTest.cs --cover --container
                                dotnet ./build-scripts/GBTest.cs --cover --container --no-cache
                              """);

            return 0;
        case "--cover":
            cover = true;

            break;
        case "--container":
            container = true;

            break;
        case "--no-cache":
            noCache = true;

            break;
        case "--dialog":
            showDialog = true;

            break;
        case "--no-dialog":
            showDialog = false;

            break;
        case "-c":
        case "--configuration":
            if (i + 1 < args.Length)
            {
                config = args[++i];
            }

            break;
        case "-f":
        case "--filter":
            if (i + 1 < args.Length)
            {
                filter = args[++i];
            }

            break;
        case "-r":
        case "--render-mode":
            if (i + 1 < args.Length)
            {
                renderMode = args[++i].Trim().ToLowerInvariant() switch
                {
                    "server" => "Server",
                    "webassembly" or "wasm" => "WebAssembly",
                    _ => null
                };

                if (renderMode is null)
                {
                    Console.WriteLine($"Unknown render mode '{args[i]}'. Use Server or WebAssembly.");

                    return 1;
                }
            }

            break;
        case "-p":
        case "--percentage":
            if ((i + 1 < args.Length) && int.TryParse(args[++i], out int p))
            {
                percentage = p;
            }

            break;
    }
}

CancellationTokenSource cts = new();
CancellationTokenSource forceCts = new();

Console.CancelKeyPress += (_, e) =>
{
    e.Cancel = true; // Prevent immediate termination of this script
    cts.Cancel();
    forceCts.CancelAfter(20_000);
};

// Resolve paths relative to this script's location
string scriptsDir = PathFinder.GetScriptsDirectory();

string testProjectDir = Path.GetFullPath(
    Path.Combine(scriptsDir, "..", "..", "test", "dymaptic.GeoBlazor.Test.Automation"));

string testProjectFilePath = Path.Combine(testProjectDir, "dymaptic.GeoBlazor.Test.Automation.csproj");

// "web" is a harness-only routing keyword, not an MTP filter. If it is forwarded to the test
// host as `--filter web`, MTP treats it as a fully-qualified-name substring match; because no
// generated test class is prefixed "WEB_" (they are CORE_/PRO_), that ran only the handful of
// tests with "Web" literally in their name (WebMapTests, *RendersAsWebComponent, *WebMercator*)
// instead of the whole web suite. Route the scope to the harness via the WEB_ONLY environment
// variable (which TestConfig reads), and pass the unattended category exclusion to the host so
// discovery, execution, and accounting select the same web tests. "core"/"pro" are left as-is:
// they align with MTP's substring filter through the CORE_/PRO_ class prefixes.
//
// The composed filter is `(<requested>)&TestCategory!~AutomationExclude`. MTP accepts `&` and `|`
// between conditions here, and a test carrying no category satisfies the negated half, so the
// composition keeps ordinary tests and drops only the excluded ones. Verified against MSTest 4.0.2
// with `--list-tests`: `FullyQualifiedName~WebMapTests` lists every test in that class, and the same
// filter combined with the exclusion lists only the ones that do not carry the category.
string? requestedFilter = filter;
bool webOnly = requestedFilter is not null && requestedFilter.Equals("web", StringComparison.OrdinalIgnoreCase);
filter = BrowserTestFilter.ApplyAutomationExclusion(requestedFilter);

// The run is only as correct as this compiled copy of the script. An out-of-date GBTest.dll was what
// let an unattended web run execute the AutomationExclude tests: it applied no category filter, so the
// host discovered and ran them. Say which filter this process actually sends, and say when the process
// is old, instead of leaving both to be inferred from a result that looks like a test defect.
WarnIfCompiledScriptIsStale(scriptsDir);
Console.WriteLine($"Requested filter: {requestedFilter ?? "(none)"}");
Console.WriteLine($"Test host filter: {filter ?? "(none)"}" + (webOnly ? " [web-only run]" : string.Empty));

// Build the argument list for `dotnet run`
List<string> buildArgs =
[
    "--project", testProjectFilePath,
    "-c", config,
    "--ignore-exit-code", "2",
    "-v:n",
    // Pass the resolved dialog setting through to the build's source generators.
    // Always explicit so behavior is deterministic and does not depend on an ambient
    // ShowScriptDialogs environment variable. See the showDialog default above.
    $"/p:ShowScriptDialogs={(showDialog ? "true" : "false")}"
];

if (filter != null)
{
    buildArgs = [..buildArgs, "--", "--filter", filter];
}

// Set environment variables to toggle optional features
Dictionary<string, string?> environmentVariables = [];

environmentVariables["COVER"] = cover ? "true" : "false";

environmentVariables["USE_CONTAINER"] = container ? "true" : "false";

environmentVariables["NO_CACHE"] = noCache ? "true" : "false";

// Propagate the dialog decision to the test host itself, not just the build's source generators.
// /p:ShowScriptDialogs (above) only governs the generators during the build; the harness decides
// at runtime whether to launch the ConsoleDialog popup from TestConfig.Initialize via the
// SHOW_DIALOG config value. Without this, --no-dialog still let the harness open the popup, whose
// window inherits this process's stdout pipe and holds it open — so GBTest hung long after the
// tests finished (until the dialog's own timeout) and never printed its summary.
environmentVariables["SHOW_DIALOG"] = showDialog ? "true" : "false";
environmentVariables["GBTEST_MANAGED_FILTER"] = "true";
environmentVariables["GBTEST_REQUESTED_FILTER"] = requestedFilter;

if (webOnly)
{
    environmentVariables["WEB_ONLY"] = "true";
}

// Only an explicit flag overrides the lane; otherwise an ambient RENDER_MODE still applies.
if (renderMode is not null)
{
    environmentVariables["RENDER_MODE"] = renderMode;
}

string renderModeSource = renderMode
    ?? Environment.GetEnvironmentVariable("RENDER_MODE")
    ?? "(.env or default Server)";
Console.WriteLine($"Render mode: {renderModeSource}");

// Execute the test project
TestProgress progress = new();

// The summary below is scraped from the test project's log file, which the harness rewrites whenever it
// runs. A run that discovers no tests never starts the harness, so it leaves the previous run's log in
// place, and this process then reports a pass or a failure that belongs to a different run. Remove the
// file first, so "no log" means "this run wrote no results" rather than "the last run was fine".
string testOutputLogPath = Path.Combine(testProjectDir, "test-run.log");

if (File.Exists(testOutputLogPath))
{
    File.Delete(testOutputLogPath);
}

int exitCode = await RunDotnetCommandWithOutputAsync(testProjectDir, "run", buildArgs, environmentVariables,
    cts.Token, forceCts.Token, progress);

Console.WriteLine("FINAL SUMMARY");
Console.WriteLine("-------------------------------------------------------");

bool failed = false;

if (progress.WasCancelled)
{
    int ran = progress.Passed + progress.Failed + progress.Skipped;
    Console.WriteLine($"Test run was cancelled. {ran} tests completed before cancellation.");

    if (ran > 0)
    {
        double passedPercentage = (double)progress.Passed / ran * 100;
        Console.WriteLine($"PASSED TESTS: {progress.Passed} / {ran} TESTS RAN ({passedPercentage:F2}%).");
        Console.WriteLine($"FAILED: {progress.Failed} / SKIPPED: {progress.Skipped}");
    }

    // A cancelled run never completed, so it can never be reported as a pass.
    Console.WriteLine("TEST RUN FAILED: Test run was cancelled before completion.");
    failed = true;
}
else
{
    Regex finalCountRegex = new(@"^.*FINAL_SUMMARY: PASSED TESTS: (?<passed>\d+) / (?<total>\d+)\s*$");

    bool summaryFound = false;
    int total = 0;
    int passed = 0;

    if (File.Exists(testOutputLogPath))
    {
        foreach (string line in await File.ReadAllLinesAsync(testOutputLogPath))
        {
            if (line.Contains("FINAL_SUMMARY"))
            {
                string content = line.Substring(38); // 38 is the timestamp plus FINAL_SUMMARY:

                if (finalCountRegex.Match(line) is { Success: true } match)
                {
                    total = int.Parse(match.Groups["total"].Value);
                    passed = int.Parse(match.Groups["passed"].Value);
                    summaryFound = true;
                }
                else
                {
                    Console.WriteLine(content);
                }
            }
        }
    }

    if (!summaryFound || total == 0)
    {
        // No completed-test summary was produced. This happens when the run aborts before any
        // test executes - e.g. AssemblyInitialize throws because the test web app never became
        // reachable, so AssemblyCleanup (which writes the FINAL_SUMMARY) never runs. Previously
        // this was reported as 100% passing because the percentage defaulted to 100 when total
        // was 0, masking a hard failure as a green run.
        Console.WriteLine("TEST RUN FAILED: No completed test results were recorded. The test run "
            + "aborted before any tests ran (for example, AssemblyInitialize failed or the test web "
            + "app was not reachable). Review the log output above for the root cause.");
        failed = true;
    }
    else
    {
        double passedPercentage = (double)passed / total * 100;
        Console.WriteLine($"PASSED TESTS: {passed} / {total} TESTS PASSED ({passedPercentage:F2}%).");

        if (passedPercentage < percentage)
        {
            Console.WriteLine($"TEST RUN FAILED: Passed percentage {passedPercentage
                :F2}% is below the required {percentage}%.");
            failed = true;
        }
    }

    // The exit code outranks the scraped summary: MSTest exits non-zero when a suite aborts without
    // recording per-test results, which is exactly when FINAL_SUMMARY can still read as a pass.
    if (exitCode != 0)
    {
        if (exitCode == 8)
        {
            Console.WriteLine("No tests ran: the test host discovered zero tests for the filter above "
                + "(MSTest reports that as exit code 8). Check the filter, and note that an unattended run "
                + "drops tests marked AutomationExclude even when a name filter selects them.");
        }

        Console.WriteLine($"TEST RUN FAILED: the test process exited with code {exitCode}, so at least "
            + "one suite did not run to completion even if the summary above looks clean. Review the "
            + "test output for the root cause.");
        failed = true;
    }
}

if (failed)
{
    return 1;
}

return 0;


/// <summary>
///     Warns when this process is a compiled copy of the harness that is older than its own sources.
/// </summary>
/// <remarks>
///     GBTest runs as a compiled script under <c>build-tools/&lt;platform&gt;/GBTest.dll</c>, and a change to
///     <c>GBTest.cs</c> or to <c>utilities/BrowserTestFilter.cs</c> does nothing until ScriptBuilder runs.
///     A stale binary keeps the old logic silently, which is how a run once reported itself as
///     filtered while launching every test in the assembly.
/// </remarks>
static void WarnIfCompiledScriptIsStale(string scriptsDir)
{
    // The path this process was started from: the compiled script when GBTest runs as a DLL, the temp
    // copy when it runs as a file-based app, and the executable when it is published single-file.
    string? compiledPath = Environment.GetCommandLineArgs().FirstOrDefault();
    string buildToolsDir = Path.GetFullPath(Path.Combine(scriptsDir, ".."));

    if (compiledPath is null
        || !File.Exists(compiledPath)
        || !Path.GetFullPath(compiledPath).StartsWith(buildToolsDir, StringComparison.OrdinalIgnoreCase))
    {
        return;
    }

    DateTime compiledAt = File.GetLastWriteTimeUtc(compiledPath);

    string[] sources =
    [
        Path.Combine(scriptsDir, "GBTest.cs"),
        Path.GetFullPath(Path.Combine(scriptsDir, "..", "utilities", "BrowserTestFilter.cs"))
    ];

    foreach (string source in sources.Where(s => File.Exists(s) && (File.GetLastWriteTimeUtc(s) > compiledAt)))
    {
        Console.WriteLine($"WARNING: {compiledPath} is older than {source}. This is an out-of-date copy "
            + "of the harness, so its filter and reporting logic may not be the logic in the source. "
            + $"Rebuild it with 'dotnet {Path.Combine(scriptsDir, "ScriptBuilder.cs")} GBTest.cs'.");
    }
}

/// <summary>
/// Runs a dotnet command and captures both stdout and stderr output.
/// Output is written to the console in real-time.
/// Handles Ctrl+C by forwarding the kill signal to the child process.
/// </summary>
/// <param name="workingDirectory">The working directory for the command.</param>
/// <param name="command">The dotnet command (e.g., "build", "restore").</param>
/// <param name="args">The arguments to pass to the command.</param>
/// <param name="environmentVariables">Optional environment variables to set for the process.</param>
/// <returns>The exit code of the process, or -1 if the run was cancelled.</returns>
static async Task<int> RunDotnetCommandWithOutputAsync(string workingDirectory,
    string command, IEnumerable<string> args, Dictionary<string, string?>? environmentVariables,
    CancellationToken cancellationToken, CancellationToken forceCancellationToken, TestProgress progress)
{
    bool summaryStarted = false;
    bool testLineMatched = false;
    // Cursor manipulation (overwriting the previous progress line in place) only makes sense on an
    // interactive terminal. When output is redirected — Claude Code, CI, `... | tee build.log` —
    // Console.GetCursorPosition().Top comes back 0, so `cursorTop - 1` is -1 and SetCursorPosition
    // throws ArgumentOutOfRangeException, which previously crashed GBTest (exit 134) right before it
    // printed its final summary. In that case just let each progress update print on its own line.
    bool supportsCursorManipulation = !Console.IsOutputRedirected;
    ConsoleColor defaultColor = Console.ForegroundColor;
    Regex testLineRegex = new(@"^\[\+(?<passed>\d+)\/x(?<failed>\d+)\/\?(?<skipped>\d+)\] (?<content>.*)$");

    try
    {
        CommandResult result = await Cli.Wrap("dotnet")
            .WithArguments($"{command} {string.Join(" ", args.Where(a => !string.IsNullOrWhiteSpace(a)))}")
            .WithWorkingDirectory(workingDirectory)
            .WithEnvironmentVariables(environmentVariables ?? [])
            // Read the exit code instead of letting CliWrap throw an uncaught CommandExecutionException.
            .WithValidation(CommandResultValidation.None)
            .WithStandardOutputPipe(PipeTarget.ToDelegate(line =>
            {
                if (!string.IsNullOrWhiteSpace(line) && !summaryStarted)
                {
                    if (line.Contains("Test run summary"))
                    {
                        summaryStarted = true;

                        return;
                    }

                    if (testLineRegex.Match(line) is { Success: true } match && !summaryStarted)
                    {
                        if (testLineMatched && supportsCursorManipulation)
                        {
                            try
                            {
                                // Move cursor up and clear the previous line. Guard against a
                                // non-positive cursor position (top row / edge cases) so we never
                                // pass a negative row to SetCursorPosition.
                                int cursorTop = Console.GetCursorPosition().Top;

                                if (cursorTop > 0)
                                {
                                    Console.SetCursorPosition(0, cursorTop - 1);
                                    Console.Write(new string(' ', Console.WindowWidth));
                                    Console.SetCursorPosition(0, cursorTop - 1);
                                }
                            }
                            catch (Exception ex) when (ex is IOException or ArgumentOutOfRangeException)
                            {
                                supportsCursorManipulation = false;

                                // In some environments (like certain CI systems), the console may not support cursor manipulation.
                                // If that happens, we just won't clear the previous line and will print updates on new lines instead.
                            }
                        }

                        int passed = int.Parse(match.Groups["passed"].Value);
                        int failed = int.Parse(match.Groups["failed"].Value);
                        int skipped = int.Parse(match.Groups["skipped"].Value);
                        string content = match.Groups["content"].Value;
                        progress.Passed = passed;
                        progress.Failed = failed;
                        progress.Skipped = skipped;
                        Console.ForegroundColor = defaultColor;
                        Console.Write("[");
                        Console.ForegroundColor = ConsoleColor.Green;
                        Console.Write($"√{passed}");
                        Console.ForegroundColor = defaultColor;
                        Console.Write("/");
                        Console.ForegroundColor = ConsoleColor.Red;
                        Console.Write($"x{failed}");
                        Console.ForegroundColor = defaultColor;
                        Console.Write("/");
                        Console.ForegroundColor = ConsoleColor.Yellow;
                        Console.Write($"?{skipped}");
                        Console.ForegroundColor = defaultColor;
                        Console.WriteLine($"] {content}");
                        testLineMatched = true;

                        return;
                    }

                    testLineMatched = false;
                    Console.WriteLine(line);
                }
            }))
            .WithStandardErrorPipe(PipeTarget.ToDelegate(line =>
            {
                // Suppress macOS malloc stack logging warning that appears on startup
                if (!string.IsNullOrWhiteSpace(line) &&
                    !line.Contains("MallocStackLogging: can't turn off malloc stack logging"))
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine(line);
                    Console.ForegroundColor = defaultColor;
                }
            }))
            .ExecuteAsync(forceCancellationToken, cancellationToken);

        return result.ExitCode;
    }
    catch (OperationCanceledException)
    {
        progress.WasCancelled = true;
        Console.WriteLine("Test run was canceled.");

        return -1;
    }
}

internal class TestProgress
{
    public int Passed { get; set; }
    public int Failed { get; set; }
    public int Skipped { get; set; }
    public bool WasCancelled { get; set; }
}
