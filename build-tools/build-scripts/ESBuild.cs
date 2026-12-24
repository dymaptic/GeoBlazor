#!/usr/bin/env dotnet
#:project ../utilities/Utilities.csproj

// ESBuild TypeScript -> JavaScript Compilation Script
// C# file-based app version of esBuild.ps1
// Usage: dotnet esBuild.cs [options]
//   -c, --configuration <Debug|Release>  Build configuration (default: Debug)
//   -f, --force                          Force rebuild, ignoring lock files and record
//   -ninst, --noinstall                  Skip npm install step
//   -nl, --nolint                        Skip ESLint step
//   -v, --verbose                        Enable verbose logging
//   -w, --watch                          Run esbuild in watch mode (rebuild on changes)
//   -h, --help                           Display help message

using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Text.RegularExpressions;
using Utilities;

// Get the actual script location using CallerFilePath (resolved at compile time)
string scriptDir = PathFinder.GetScriptsDirectory();

// Parse command line arguments
string configuration = Environment.GetEnvironmentVariable("Configuration") ?? "Debug";
bool force = false;
bool help = false;
bool verbose = false;
bool lint = true;
bool install = true;
bool watch = false;

for (int i = 0; i < args.Length; i++)
{
    string arg = args[i].ToLowerInvariant();
    switch (arg)
    {
        case "-c":
        case "--configuration":
            if (i + 1 < args.Length)
            {
                configuration = args[++i];
            }
            break;
        case "-f":
        case "--force":
            force = true;
            break;
        case "-h":
        case "--help":
            help = true;
            break;
        case "-v":
        case "--verbose":
            verbose = true;
            break;
        case "-nl":
        case "--nolint":
            lint = false;
            break;
        case "-ninst":
        case "--noinstall":
            install = false;
            break;
        case "-w":
        case "--watch":
            watch = true;
            break;
        default:
            // Check for combined forms like "-c=Release"
            if (arg.StartsWith("-c=") || arg.StartsWith("--configuration="))
            {
                configuration = args[i].Split('=', 2)[1];
            }
            break;
    }
}

Trace.Listeners.Add(new ConsoleTraceListener());
Trace.AutoFlush = true;

if (help)
{
    Trace.WriteLine("ESBuild TypeScript -> JavaScript Compilation Script");
    Trace.WriteLine("");
    Trace.WriteLine("Parameters:");
    Trace.WriteLine("  -f, --force                          Removes any lock files and forces the script to run");
    Trace.WriteLine("  -c, --configuration <string>         Build configuration (default is 'Debug')");
    Trace.WriteLine("                                       Valid values are 'Debug' and 'Release'");
    Trace.WriteLine("  -nl, --nolint                        Skip ESLint step");
    Trace.WriteLine("  -ninst, --noinstall                  Skip npm install step");
    Trace.WriteLine("  -v, --verbose                        Enable verbose logging");
    Trace.WriteLine("  -w, --watch                          Run esbuild in watch mode (rebuild on changes)");
    Trace.WriteLine("  -h, --help                           Display this help message");
    
    return 0;
}

if (verbose)
{
    Trace.WriteLine("ESBUILD Launching...");
}

// Normalize configuration
configuration = configuration.Equals("release", StringComparison.OrdinalIgnoreCase) ? "Release" : "Debug";

// Scripts are in <repo root>/build-tools/build-scripts
// Library source is at <repo root>/src/dymaptic.GeoBlazor relative to build folder
string sourceDir = Path.GetFullPath(Path.Combine(scriptDir, "..", "..", "src", "dymaptic.GeoBlazor"));

string scriptsDir = Path.Combine(sourceDir, "Scripts");
string outputDir = Path.Combine(sourceDir, "wwwroot", "js");
string recordFilePath = Path.GetFullPath(Path.Combine(sourceDir, "..", ".esbuild-record.json"));

string currentBranch = GetCurrentGitBranch(sourceDir);
string sourceMapBaseUrl = GetSourceMapBaseUrl(sourceDir);

// Read the current record before the build — its timestamp becomes the "previous" after this build
var preBuildRecord = GetLastBuildRecord(recordFilePath);

if (!force)
{
    bool needsBuild = CheckIfNeedsBuild(
        recordFilePath,
        currentBranch,
        sourceMapBaseUrl,
        scriptsDir, outputDir, "CORE", configuration);

    if (!needsBuild)
    {
        Environment.Exit(0);
    }
}

if (!verbose)
{
    Trace.WriteLine("ESBUILD Launching...");
}

try
{
    // Ensure output directory exists
    if (!Directory.Exists(outputDir))
    {
        Directory.CreateDirectory(outputDir);
    }

    if (install)
    {
        // npm install
        await ProcessRunner.RunNpmCommand(sourceDir, "install");
        Trace.WriteLine("-----");
    }

    if (lint)
    {
        Trace.WriteLine("ESBUILD: Running ESLint...");
        await ProcessRunner.RunNpmCommand(sourceDir, "run lint");
        Trace.WriteLine("-----");
    }

    // Run build
    string buildCommand = configuration == "Release" ? "run releaseBuild" : "run debugBuild";
    await ProcessRunner.RunNpmCommand(sourceDir, buildCommand);
    Trace.WriteLine("-----");

    // Clean up old chunk files. The cutoff is configuration-aware:
    //  - Debug (local incremental): keep ONLY the set we just built (cutoff = this build's
    //    timestamp). Halving the on-disk file count reduces the work of the unconditional
    //    .NET StaticWebAssets targets, which catalog every file on every build.
    //  - Release: keep current + previous (cutoff = previous build's timestamp), preserving
    //    the dotnet/sdk#49988 mitigation. GeoBlazorBuild.cs already hard-cleans wwwroot/js in
    //    its clean step, so Release builds start empty and this cutoff is effectively a no-op.
    // Either way, deletion runs AFTER esbuild writes the fresh set, so the just-built files
    // (mtime ≈ now) are always preserved.
    long cleanupCutoff = configuration == "Release"
        ? preBuildRecord.PreviousTimestamp
        : preBuildRecord.Timestamp;
    CleanupOldChunks(outputDir, cleanupCutoff, verbose);

    // Update build record: current timestamp becomes "previous" for the next build
    SaveBuildRecord(recordFilePath, currentBranch, preBuildRecord.Timestamp, configuration, sourceMapBaseUrl);

    Trace.WriteLine("ESBUILD: NPM Build Complete");

    if (watch)
    {
        await RunWatchLoop(sourceDir, scriptsDir, buildCommand, verbose);
    }

    return 0;
}
catch (Exception ex)
{
    Console.Error.WriteLine("ESBUILD: An error occurred in esBuild.cs");
    Console.Error.WriteLine($"{ex.Message}{Environment.NewLine}{ex.StackTrace}");
    return 1;
}

// ============================================================================
// Helper Methods
// ============================================================================

/// <summary>
/// Gets the current Git branch name for a repository.
/// </summary>
/// <param name="workingDirectory">The directory within the Git repository.</param>
/// <returns>The branch name, or "unknown" if Git is unavailable or fails.</returns>
static string GetCurrentGitBranch(string workingDirectory)
{
    try
    {
        var psi = new ProcessStartInfo
        {
            FileName = "git",
            Arguments = "rev-parse --abbrev-ref HEAD",
            WorkingDirectory = workingDirectory,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };

        using var process = Process.Start(psi);
        if (process is null) return "no-git";

        string output = process.StandardOutput.ReadToEnd().Trim();
        process.WaitForExit();

        return process.ExitCode == 0 ? output : "no-git";
    }
    catch
    {
        return "no-git";
    }
}

/// <summary>
/// Reads the last build record from the JSON file.
/// The record contains the timestamp of the last successful build and the branch name.
/// </summary>
/// <param name="recordFilePath">Path to the .esbuild-record.json file.</param>
/// <returns>A tuple containing the Unix timestamp (milliseconds) and branch name.</returns>
static BuildRecord GetLastBuildRecord(string recordFilePath)
{
    if (!File.Exists(recordFilePath))
    {
        return new BuildRecord();
    }

    try
    {
        string json = File.ReadAllText(recordFilePath);
        using var doc = JsonDocument.Parse(json);
        var root = doc.RootElement;

        long timestamp = root.TryGetProperty("timestamp", out var ts) ? ts.GetInt64() : 0;
        long previousTimestamp = root.TryGetProperty("previousTimestamp", out var pts) ? pts.GetInt64() : 0;
        string branch = root.TryGetProperty("branch", out var br) ? br.GetString() ?? "unknown" : "unknown";
        string recordedConfiguration = root.TryGetProperty("configuration", out var cfg)
            ? cfg.GetString() ?? "unknown"
            : "unknown";
        string recordedSourceMapBaseUrl = root.TryGetProperty("sourceMapBaseUrl", out var mapUrl)
            ? mapUrl.GetString() ?? "unknown"
            : "unknown";

        return new BuildRecord(timestamp, previousTimestamp, branch, recordedConfiguration, recordedSourceMapBaseUrl);
    }
    catch
    {
        return new BuildRecord();
    }
}

/// <summary>
/// Gets the source-map base URL ESBuild will embed in Release output. Matches the resolution in esBuild.js:
/// prefer GEOBLAZOR_SOURCE_MAP_BASE_URL, otherwise derive the hosted URL from GeoBlazorVersion in
/// Directory.Build.props, always ending with a slash.
/// </summary>
/// <param name="sourceDirectory">The library project directory.</param>
/// <returns>The effective source-map base URL.</returns>
static string GetSourceMapBaseUrl(string sourceDirectory)
{
    string? configured = Environment.GetEnvironmentVariable("GEOBLAZOR_SOURCE_MAP_BASE_URL")?.Trim();
    string baseUrl;

    if (!string.IsNullOrEmpty(configured))
    {
        baseUrl = configured;
    }
    else
    {
        string propsPath = Path.GetFullPath(Path.Combine(sourceDirectory, "..", "..", "Directory.Build.props"));
        string props = File.ReadAllText(propsPath);
        Match match = Regex.Match(props, "<GeoBlazorVersion>([^<]+)</GeoBlazorVersion>");

        if (!match.Success)
        {
            throw new InvalidOperationException(
                "Could not read GeoBlazorVersion from Directory.Build.props for the source map URL.");
        }

        baseUrl = $"https://geoblazor.com/sourcemaps/{match.Groups[1].Value.Trim()}/";
    }

    return baseUrl.EndsWith('/') ? baseUrl : $"{baseUrl}/";
}

/// <summary>
/// Determines whether a TypeScript build is needed.
/// A build is needed if scripts were modified since the last build or the output directory is
/// empty. A branch change alone does NOT force a rebuild when scripts are unchanged and output
/// already exists: that would regenerate hashed split chunks with new names, orphaning the
/// static web assets MSBuild already cataloged (dotnet/sdk#49988) — the cause of 404 chunk loads.
/// This also makes CI detached-HEAD branch noise ("HEAD"/"unknown" vs the real branch) harmless.
/// </summary>
/// <param name="recordFilePath">Path to the build record file.</param>
/// <param name="currentBranch">The current Git branch name.</param>
/// <param name="sourceMapBaseUrl">The effective source-map base URL for the current build.</param>
/// <param name="scriptsDir">Path to the TypeScript source files.</param>
/// <param name="outputDir">Path to the JavaScript output directory.</param>
/// <param name="sourceProject">The source project name used in trace output.</param>
/// <param name="requestedConfiguration">The requested Debug or Release configuration.</param>
/// <returns>True if a build should be performed.</returns>
static bool CheckIfNeedsBuild(string recordFilePath, string currentBranch, string sourceMapBaseUrl,
    string scriptsDir, string outputDir, string sourceProject, string requestedConfiguration)
{
    BuildRecord lastBuild = GetLastBuildRecord(recordFilePath);

    bool outputPresent = Directory.Exists(outputDir) && Directory.GetFiles(outputDir).Length > 0;
    bool configurationChanged = !string.Equals(lastBuild.Configuration, requestedConfiguration,
        StringComparison.OrdinalIgnoreCase);
    bool sourceMapBaseUrlChanged = !string.Equals(lastBuild.SourceMapBaseUrl, sourceMapBaseUrl,
        StringComparison.Ordinal);

    if (configurationChanged)
    {
        Trace.WriteLine($"ESBUILD {sourceProject}: Configuration changed from {lastBuild.Configuration} "
            + $"to {requestedConfiguration}. Rebuilding.");
    }

    if (sourceMapBaseUrlChanged)
    {
        Trace.WriteLine($"ESBUILD {sourceProject}: Source map base URL changed from {lastBuild.SourceMapBaseUrl} "
            + $"to {sourceMapBaseUrl}. Rebuilding.");
    }

    // Just built — ESBuild can be triggered more than once per run (e.g. the library build
    // followed by a samples publish). Skip to avoid regenerating hashed chunks already cataloged.
    // Only when the output is still there: a clean step that emptied the output directory right
    // after a build must still trigger a rebuild.
    if (!configurationChanged && !sourceMapBaseUrlChanged && outputPresent
        && lastBuild.Timestamp > DateTimeOffset.UtcNow.AddMinutes(-1).ToUnixTimeMilliseconds())
    {
        Trace.WriteLine($"ESBUILD {sourceProject}: Was built within the past 1 minute, will skip this build.");
        return false;
    }

    bool scriptsChanged = GetScriptsModifiedSince(scriptsDir, lastBuild.Timestamp, sourceProject);

    // Scripts unchanged with output already present: rebuilding would only churn chunk hashes
    // and orphan cataloged static web assets. Skip regardless of any branch change.
    if (!configurationChanged && !sourceMapBaseUrlChanged && !scriptsChanged && outputPresent)
    {
        Trace.WriteLine($"ESBUILD {sourceProject}: No Scripts changes since last build and output is present. Skipping build.");
        return false;
    }

    // Past here a build is needed (scripts changed or output missing). A genuine branch change
    // is only relevant in these cases and is logged for traceability.
    bool branchChanged = currentBranch != "no-git" && currentBranch != lastBuild.Branch;
    if (branchChanged)
    {
        Trace.WriteLine($"ESBUILD {sourceProject}: Git branch changed from \"{lastBuild.Branch}\" to \"{currentBranch}\".");
    }

    if (configurationChanged || sourceMapBaseUrlChanged)
    {
        return true;
    }

    Trace.WriteLine(scriptsChanged
        ? $"ESBUILD {sourceProject}: Changes detected in Scripts folder. Proceeding with build."
        : $"ESBUILD {sourceProject}: Output directory is empty. Proceeding with build.");
    return true;
}

/// <summary>
/// Watches the library's Scripts directory for TypeScript changes, debounces bursts of events
/// from a single save, and re-runs the npm build on every settled change. Watchers are paused
/// during the rebuild itself so the rebuild's own writes do not feedback-trigger another one.
/// Blocks until Ctrl+C.
/// </summary>
static async Task RunWatchLoop(
    string sourceDir,
    string scriptsDir,
    string buildCommand,
    bool verbose)
{
    string label = "CORE";
    Trace.WriteLine("-----");
    Trace.WriteLine($"ESBUILD {label}: Watching for changes in Scripts folders. Press Ctrl+C to stop.");

    using var rebuildSignal = new SemaphoreSlim(0, int.MaxValue);
    using var cts = new CancellationTokenSource();

    ConsoleCancelEventHandler cancelHandler = (_, e) =>
    {
        Trace.WriteLine($"ESBUILD {label}: Stop requested, exiting watch loop...");
        cts.Cancel();
        e.Cancel = true;
    };
    Console.CancelKeyPress += cancelHandler;

    var watchers = new List<FileSystemWatcher>();

    FileSystemWatcher CreateWatcher(string dir)
    {
        var w = new FileSystemWatcher(dir)
        {
            IncludeSubdirectories = true,
            Filter = "*.ts",
            NotifyFilter = NotifyFilters.LastWrite | NotifyFilters.FileName | NotifyFilters.Size
        };
        w.Changed += (_, _) => rebuildSignal.Release();
        w.Created += (_, _) => rebuildSignal.Release();
        w.Deleted += (_, _) => rebuildSignal.Release();
        w.Renamed += (_, _) => rebuildSignal.Release();
        w.Error += (_, args) =>
            Trace.WriteLine($"ESBUILD {label}: Watcher error on {dir}: {args.GetException().Message}");
        w.EnableRaisingEvents = true;
        return w;
    }

    if (Directory.Exists(scriptsDir))
    {
        watchers.Add(CreateWatcher(scriptsDir));
        Trace.WriteLine($"ESBUILD {label}: Watching {scriptsDir}");
    }

    const int debounceMs = 500;

    try
    {
        while (!cts.IsCancellationRequested)
        {
            await rebuildSignal.WaitAsync(cts.Token);

            // Debounce — keep draining for `debounceMs` of quiet
            while (true)
            {
                await Task.Delay(debounceMs, cts.Token);
                bool drained = false;
                while (rebuildSignal.Wait(0)) { drained = true; }
                if (!drained) break;
            }

            // Pause watchers — the rebuild's own writes would otherwise re-trigger it
            foreach (var w in watchers) w.EnableRaisingEvents = false;

            try
            {
                Trace.WriteLine($"ESBUILD {label}: Change detected, rebuilding...");
                await ProcessRunner.RunNpmCommand(sourceDir, buildCommand);
                Trace.WriteLine($"ESBUILD {label}: Rebuild complete. Watching...");
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine($"ESBUILD {label}: Rebuild failed: {ex.Message}");
                Trace.WriteLine($"ESBUILD {label}: Watching for next change...");
            }
            finally
            {
                // Settle, drain any events from the rebuild, then resume
                try { await Task.Delay(200, cts.Token); } catch (OperationCanceledException) { }
                while (rebuildSignal.Wait(0)) { }
                foreach (var w in watchers) w.EnableRaisingEvents = true;
            }
        }
    }
    catch (OperationCanceledException)
    {
        // Ctrl+C — fall through to cleanup
    }
    finally
    {
        Console.CancelKeyPress -= cancelHandler;
        foreach (var w in watchers) w.Dispose();
    }
}

/// <summary>
/// Saves the build record to a JSON file after a successful build.
/// Records the current timestamp, previous timestamp, branch name, and configuration.
/// The previous timestamp is used by cleanup to identify files safe to delete — only files
/// older than the PREVIOUS build are removed, so that files MSBuild already cataloged
/// (from the most recent build) are preserved. This avoids the dotnet/sdk#49988 race condition.
/// </summary>
/// <param name="recordFilePath">Path where the record should be saved.</param>
/// <param name="branch">The current Git branch name.</param>
/// <param name="previousTimestamp">The timestamp from the prior build record (shifted to previousTimestamp).</param>
/// <param name="configuration">The Debug or Release configuration that produced the output.</param>
/// <param name="sourceMapBaseUrl">The effective source-map base URL embedded in the output.</param>
static void SaveBuildRecord(string recordFilePath, string branch, long previousTimestamp, string configuration,
    string sourceMapBaseUrl)
{
    // buffer 30 seconds into the future to avoid edge cases
    long timestamp = DateTimeOffset.UtcNow.AddSeconds(5).ToUnixTimeMilliseconds();
    // Write JSON manually to avoid reflection-based serialization (not compatible with Native AOT)
    string json = $$"""
        {
          "timestamp": {{timestamp}},
          "previousTimestamp": {{previousTimestamp}},
          "branch": "{{branch.Replace("\\", "\\\\").Replace("\"", "\\\"")}}",
          "configuration": "{{configuration}}",
          "sourceMapBaseUrl": "{{sourceMapBaseUrl.Replace("\\", "\\\\").Replace("\"", "\\\"")}}"
        }
        """;
    File.WriteAllText(recordFilePath, json);
}

/// <summary>
/// Deletes old chunk files from the output directory that predate the supplied cutoff timestamp.
/// This addresses the accumulation of hashed chunk files from esbuild code splitting. The cutoff
/// is the caller's choice: passing the current build's timestamp keeps only the set just built
/// (used for Debug/local incremental builds to halve the on-disk file count), while passing the
/// previous build's timestamp keeps current + previous (used for Release to preserve the
/// dotnet/sdk#49988 static-web-asset fingerprinting mitigation). The just-built set is always
/// preserved because this runs after esbuild writes it (its files' mtime is newer than either cutoff).
/// </summary>
/// <param name="outputDir">Path to the wwwroot/js output directory.</param>
/// <param name="previousTimestamp">Cutoff timestamp for deletion; files older than this are removed. Pass the current-build timestamp to keep only the current set, or the previous-build timestamp to keep current + previous.</param>
/// <param name="verbose">If true, logs each deleted file.</param>
static void CleanupOldChunks(string outputDir, long previousTimestamp, bool verbose)
{
    if (previousTimestamp <= 0)
    {
        Trace.WriteLine("ESBUILD: No previous build record for cleanup (need 3+ builds). Skipping.");
        return;
    }

    if (!Directory.Exists(outputDir))
    {
        return;
    }

    var cutoffTime = DateTimeOffset.FromUnixTimeMilliseconds(previousTimestamp).UtcDateTime;
    int deletedCount = 0;
    long freedBytes = 0;
    int errorCount = 0;

    // esbuild chunk files have an 8-char uppercase alphanumeric hash before the extension,
    // e.g. gb_AreaMeasurement2D_LJWIAPAM.js / gb_AreaMeasurement2D_LJWIAPAM.js.map
    // Non-chunk files like geoBlazor.js do NOT have this pattern and must be preserved.
    var chunkHashPattern = new Regex(@"_[A-Z0-9]{8}\.js(\.map)?$", RegexOptions.Compiled);

    foreach (string file in Directory.GetFiles(outputDir, "*.js*", SearchOption.TopDirectoryOnly))
    {
        if (!chunkHashPattern.IsMatch(Path.GetFileName(file)))
        {
            continue;
        }

        try
        {
            var lastWrite = File.GetLastWriteTimeUtc(file);
            if (lastWrite < cutoffTime)
            {
                long size = new FileInfo(file).Length;
                File.Delete(file);
                deletedCount++;
                freedBytes += size;
                if (verbose)
                {
                    Trace.WriteLine($"ESBUILD: Deleted old chunk: {Path.GetFileName(file)}");
                }
            }
        }
        catch (Exception ex)
        {
            errorCount++;
            if (verbose)
            {
                Trace.WriteLine($"ESBUILD: Failed to delete {Path.GetFileName(file)}: {ex.Message}");
            }
        }
    }

    if (deletedCount > 0)
    {
        double freedMB = freedBytes / (1024.0 * 1024.0);
        Trace.WriteLine($"ESBUILD: Cleaned up {deletedCount} old chunk files ({freedMB:F1}MB freed).");
    }
    else
    {
        Trace.WriteLine("ESBUILD: No old chunks to clean up.");
    }

    if (errorCount > 0)
    {
        Trace.WriteLine($"ESBUILD: {errorCount} files could not be deleted (may be locked).");
    }
}

/// <summary>
/// Checks if any TypeScript files in the Scripts directory have been modified
/// since the given timestamp.
/// </summary>
/// <param name="scriptsDir">Path to the Scripts directory to scan.</param>
/// <param name="lastTimestamp">Unix timestamp (milliseconds) of the last build.</param>
/// <returns>True if any files have been modified since the timestamp.</returns>
static bool GetScriptsModifiedSince(string scriptsDir, long lastTimestamp, string sourceProject)
{
    if (!Directory.Exists(scriptsDir))
    {
        return true; // Force rebuild if Scripts folder doesn't exist
    }

    var lastBuildTime = DateTimeOffset.FromUnixTimeMilliseconds(lastTimestamp).DateTime;

    foreach (string file in Directory.GetFiles(scriptsDir, "*.ts", SearchOption.AllDirectories))
    {
        if (File.GetLastWriteTimeUtc(file) > lastBuildTime)
        {
            Trace.WriteLine($"ESBUILD {sourceProject}: File {file} modified at {File.GetLastWriteTimeUtc(file).ToLocalTime():T} (last build: {lastBuildTime.ToLocalTime():T})");
            return true;
        }
    }

    return false;
}

record BuildRecord(long Timestamp = 0, long PreviousTimestamp = 0, string Branch = "unknown",
    string Configuration = "unknown", string SourceMapBaseUrl = "unknown");
