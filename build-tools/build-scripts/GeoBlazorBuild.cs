#!/usr/bin/env dotnet

#:package Polly.Core@8.6.5
#:project ../utilities/Utilities.csproj

// GeoBlazorBuild - Primary build script for the GeoBlazor library
// Usage: dotnet GeoBlazorBuild.dll [options] or ./GeoBlazorBuild.exe [options]
//   -pub, --publish-version            Truncate the build version to 3 digits for NuGet (default is false)
//   -docs, --generate-docs             Generate documentation files for the docs site (default is false)
//   -xml, --generate-xml               Generate the XML comments for intellisense (default is false)
//   -pkg, --package                    Create NuGet packages (default is false)
//   -bl, --binlog                      Generate MSBuild binary log files (default is false)
//   -v, --version <string>             Specify a custom version number, or "current" (default is to auto-increment)
//   -c, --configuration <string>       Build configuration (default is 'Release')
//   -nc, --no-clean                    Skip the clean step (default is false)
//   -retries <int>                     Number of times to retry the build on failure (default is 5)
//   -fast, --fast                      Incremental dev build: skip clean, version bump, docs, xml, package; defaults to Debug
//   -h, --help                         Display this help message

using System.Text.Json;
using System.Text.RegularExpressions;
using System.Xml.Linq;
using Utilities;


// Paths
// Get the script cs file path, that way we can run this script from either the CS file or the Executable
string scriptsDir = PathFinder.GetScriptsDirectory();

// Scripts folder is at <repo root>/build-tools/build-scripts/, and the library root is the repo root
string coreRepoRoot = Path.GetFullPath(Path.Combine(scriptsDir, "..", ".."));

string corePropsPath = Path.Combine(coreRepoRoot, "Directory.Build.props");
string coreProjectPath = Path.Combine(coreRepoRoot, "src", "dymaptic.GeoBlazor");

DateTime scriptStartTime = DateTime.Now;

// Reuse a warm MSBuild server node across the sequential dotnet invocations below.
Environment.SetEnvironmentVariable("MSBUILDUSESERVER", "1");
Environment.SetEnvironmentVariable("DOTNET_CLI_USE_MSBUILD_SERVER", "1");

// Parse command line arguments
bool publishVersion = false;
bool generateDocs = false;
bool generateXmlComments = false;
bool package = false;
bool binlog = false;
bool help = false;
bool clean = true;
bool fast = false;
bool configExplicitlySet = false;
string? customVersion = null;
string configuration = Environment.GetEnvironmentVariable("Configuration") ?? "Release";
int buildRetries = 5;

for (int i = 0; i < args.Length; i++)
{
    string arg = args[i].ToLowerInvariant();

    switch (arg)
    {
        case "-pub":
        case "--publish-version":
            publishVersion = true;

            break;
        case "-docs":
        case "--generate-docs":
            generateDocs = true;

            break;
        case "-xml":
        case "--generate-xml":
            generateXmlComments = true;

            break;
        case "-pkg":
        case "--package":
            package = true;

            break;
        case "-bl":
        case "--binlog":
            binlog = true;

            break;
        case "-h":
        case "--help":
            help = true;

            break;
        case "-nc":
        case "--no-clean":
            clean = false;

            break;
        case "-fast":
        case "--fast":
            fast = true;

            break;
        case "-v":
        case "--version":
            if (i + 1 < args.Length)
            {
                string version = args[++i];

                if (version.Trim('"') == "current")
                {
                    customVersion = ReadCurrentVersion(corePropsPath, "GeoBlazorVersion");
                }
                else
                {
                    customVersion = version.Trim('"');
                }
            }

            break;
        case "-c":
        case "--configuration":
            if (i + 1 < args.Length)
            {
                configuration = args[++i];
                configExplicitlySet = true;
            }

            break;
        case "-retries":
        case "--retries":
            if ((i + 1 < args.Length) && int.TryParse(args[++i], out int retries))
            {
                buildRetries = retries;
            }

            break;
    }
}

if (help)
{
    Console.WriteLine("GeoBlazor Build Script");
    Console.WriteLine();
    Console.WriteLine("Parameters:");
    Console.WriteLine(
        "  -pub, --publish-version            Truncate the build version to 3 digits for NuGet (default is false)");

    Console.WriteLine(
        "  -docs, --generate-docs             Generate documentation files for the docs site (default is false)");

    Console.WriteLine(
        "  -xml, --generate-xml               Generate the XML comments for intellisense (default is false)");
    Console.WriteLine("  -pkg, --package                    Create NuGet packages (default is false)");
    Console.WriteLine("  -bl, --binlog                      Generate MSBuild binary log files (default is false)");

    Console.WriteLine(
        "  -v, --version <string>             Specify a custom version number (default is to auto-increment)");
    Console.WriteLine("  -c, --configuration <string>       Build configuration (default is 'Release')");
    Console.WriteLine("  -nc, --no-clean                    Skip the clean step (default is false)");

    Console.WriteLine(
        "  -retries <int>                     Number of times to retry the build on failure (default is 5)");

    Console.WriteLine(
        "  -fast, --fast                      Incremental dev build: skip clean, version bump, docs, xml, package; defaults to Debug");
    Console.WriteLine("  -h, --help                         Display this help message");

    return 0;
}

// Fast (incremental dev) mode: flip the anti-incremental release defaults.
if (fast)
{
    // Clean and version-bump (a global MSBuild evaluation input) both defeat incrementality.
    clean = false;

    if (!configExplicitlySet)
    {
        configuration = "Debug";
    }

    // Warn then ignore any release-only heavy steps passed alongside -fast.
    if (generateDocs || generateXmlComments || package)
    {
        Console.WriteLine(
            "WARNING: -fast ignores -docs, -xml, and -pkg (release-only steps).");
    }

    generateDocs = false;
    generateXmlComments = false;
    package = false;
}

CancellationTokenSource cts = new();

// Handle Ctrl+C by killing the child process
Console.CancelKeyPress += async (_, e) =>
{
    e.Cancel = true; // Prevent immediate termination of this script
    Console.WriteLine("Cancellation requested, waiting for current operations to complete...");
    await cts.CancelAsync();
    Environment.Exit(1);
};

Console.WriteLine("Starting GeoBlazor Build Script");
Console.WriteLine($"Fast (incremental dev) Build: {fast}");
Console.WriteLine($"Set NuGet Publish Version Build: {publishVersion}");
Console.WriteLine($"Generate Documentation Files: {generateDocs}");
Console.WriteLine($"Generate XML Documentation: {generateXmlComments}");
Console.WriteLine($"Build Package: {package}");
Console.WriteLine($"Version: {customVersion ?? "(auto)"}");
Console.WriteLine($"Configuration: {configuration}");
Console.WriteLine($"Build Retries: {buildRetries}");
Console.WriteLine($"Generating MSBuild Binary Logs: {binlog}");

int step = 1;
DateTime stepStartTime = DateTime.Now;

try
{
    string version = customVersion ?? "";
    bool customVersionSet = !string.IsNullOrEmpty(customVersion);

    // Fast mode reads the current version without bumping (writing props breaks incrementality).
    if (fast && !customVersionSet)
    {
        version = ReadCurrentVersion(corePropsPath, "GeoBlazorVersion");
    }

    // STEP: Stop the Analyzers running in your IDE, so the build can continue
    GbCli.WriteStepHeader(step, "Preparing Build Environment. Stopping IDE Analyzers.");
    ProcessKiller.KillProcessesLoadingModuleUnderRoot("dymaptic.GeoBlazor.Analyzers.dll", coreRepoRoot);

    GbCli.WriteStepCompleted(step, stepStartTime);
    step++;
    stepStartTime = DateTime.Now;


    if (clean)
    {
        // STEP: Clean old build artifacts
        GbCli.WriteStepHeader(step, "Cleaning old build artifacts");

        // Docker redirects obj/ to a persistent cache mount (GBObjCacheRoot, see Directory.Build.props).
        // `dotnet clean` has no implicit restore and fails (NETSDK1005) on a cached project.assets.json
        // written for an older TargetFramework. The container starts from freshly-copied source with no
        // bin/, so skip clean there; the explicit restore below regenerates the assets file.
        bool objCacheRedirected = !string.IsNullOrEmpty(Environment.GetEnvironmentVariable("GBObjCacheRoot"));

        List<Task> cleanTasks = [];

        if (!objCacheRedirected)
        {
            cleanTasks.Add(ProcessRunner.RunDotnetCommand(coreProjectPath, "clean", null, cts.Token,
                $"\"{Path.Combine(coreProjectPath, "dymaptic.GeoBlazor.csproj")}\""));
        }

        cleanTasks.Add(Task.Run(() => DeleteDirectoryIfExists(Path.Combine(coreProjectPath, "bin"))));
        // No-op when objCacheRedirected: the real obj/ lives under GBObjCacheRoot and is kept on purpose.
        cleanTasks.Add(Task.Run(() => DeleteDirectoryIfExists(Path.Combine(coreProjectPath, "obj"))));
        cleanTasks.Add(Task.Run(() => DeleteDirectoryContentsIfExists(Path.Combine(coreProjectPath, "wwwroot", "js"))));
        cleanTasks.Add(Task.Run(() => DeleteFileIfExists(Path.Combine(coreProjectPath, "esBuild.lock"))));
        await Task.WhenAll(cleanTasks);

        GbCli.WriteStepCompleted(step, stepStartTime);
        step++;
    }

    // STEP: Update library versions (if no custom version specified; skipped in fast mode)
    if (!customVersionSet && !fast)
    {
        stepStartTime = DateTime.Now;
        GbCli.WriteStepHeader(step, "Updating Library Versions");

        XDocument coreProps = XDocument.Load(corePropsPath);
        string? currentCoreVersion = coreProps.Root?.Element("PropertyGroup")?.Element("GeoBlazorVersion")?.Value;

        string newCoreVersion = await BumpVersionAsync(coreRepoRoot, publishVersion);

        version = newCoreVersion;

        if (currentCoreVersion == version)
        {
            Console.WriteLine($"Core Version is already set to {version}, no update needed.");
        }
        else
        {
            Console.WriteLine($"Updating Core Version from {currentCoreVersion} to {version}");
            coreProps.Root?.Element("PropertyGroup")?.SetElementValue("GeoBlazorVersion", version);
            coreProps.Save(corePropsPath);
        }

        GbCli.WriteStepCompleted(step, stepStartTime);
        step++;
    }

    // Core-specific steps
    // STEP: Restore .NET packages for Core
    stepStartTime = DateTime.Now;
    GbCli.WriteStepHeader(step, "Restoring GeoBlazor Core .NET Packages");

    // The restore triggers ESBuild, so it must receive the same effective version as the build step and the
    // sourcemaps zip target. Otherwise a `-v` build embeds the Directory.Build.props version in the map URLs.
    await ProcessRunner.RunDotnetCommand(coreProjectPath, "restore", null, cts.Token,
        [$"/p:Configuration={configuration}", $"/p:GeoBlazorVersion={version}"]);

    GbCli.WriteStepCompleted(step, stepStartTime);
    step++;

    // STEP: Build Core Project and NuGet Package
    stepStartTime = DateTime.Now;
    GbCli.WriteStepHeader(step, package ? "Building Core Project and NuGet Package" : "Building Core Project");

    List<string> coreBuildArgs =
    [
        "dymaptic.GeoBlazor.csproj",
        "--no-restore",
        "-c",
        configuration,
        $"/p:GenerateDocs={generateDocs.ToString().ToLower()}",
        $"/p:GenerateXmlComments={generateXmlComments.ToString().ToLower()}",
        $"/p:GeoBlazorVersion={version}",
        $"/p:GeneratePackage={package.ToString().ToLower()}",
        "/p:ShowScriptDialogs=false"
    ];

    if (binlog)
    {
        coreBuildArgs.Add($"-bl:\"{Path.Combine(coreRepoRoot, $"core_build_{configuration.ToLower()}.binlog")}\"");
    }

    Console.WriteLine($"Executing 'dotnet build {string.Join(" ", coreBuildArgs)}'");

    await ProcessRunner.RunDotnetCommand(coreProjectPath, "build", null, cts.Token, coreBuildArgs);

    // Verify JavaScript files were created
    string coreJsPath = Path.Combine(coreProjectPath, "wwwroot", "js");

    if (!Directory.Exists(coreJsPath) || (Directory.GetFiles(coreJsPath, "*.js").Length == 0))
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine("ERROR: Core JavaScript files still not found after waiting. Exiting.");
        Console.ResetColor();

        return 1;
    }

    if (package)
    {
        // Copy generated NuGet package to repo root
        DeleteFilesIfExists(coreRepoRoot, "dymaptic.GeoBlazor.*.nupkg");
        string coreBinPath = Path.Combine(coreProjectPath, "bin", configuration);

        if (Directory.Exists(coreBinPath))
        {
            FileInfo? coreNupkg = Directory.GetFiles(coreBinPath, "*.nupkg", SearchOption.AllDirectories)
                .Select(f => new FileInfo(f))
                .OrderByDescending(f => f.LastWriteTime)
                .FirstOrDefault();

            if (coreNupkg is null)
            {
                throw new FileNotFoundException("NuGet package not found in Core bin directory.");
            }

            File.Copy(coreNupkg.FullName, Path.Combine(coreRepoRoot, coreNupkg.Name), true);
            Console.WriteLine($"Copied {coreNupkg.Name} to {coreRepoRoot}");
        }
    }

    GbCli.WriteStepCompleted(step, stepStartTime);
    step++;
    return 0;
}
catch (Exception ex)
{
    Console.WriteLine($"An error occurred: {ex.Message}");

    return 1;
}
finally
{
    TimeSpan totalTime = DateTime.Now - scriptStartTime;

    Console.WriteLine();
    Console.BackgroundColor = ConsoleColor.DarkBlue;
    Console.ForegroundColor = ConsoleColor.White;
    Console.Write($"Total script execution time: {totalTime}.");
    Console.ResetColor();
    Console.WriteLine();
}

/// <summary>
/// Deletes matching files from a directory if it exists.
/// </summary>
static void DeleteFilesIfExists(string directory, string searchPattern)
{
    if (!Directory.Exists(directory))
    {
        return;
    }

    foreach (string path in Directory.GetFiles(directory, searchPattern, SearchOption.TopDirectoryOnly))
    {
        DeleteFileIfExists(path);
    }
}

/// <summary>
/// Deletes a file if it exists.
/// </summary>
static void DeleteFileIfExists(string path)
{
    if (File.Exists(path))
    {
        try
        {
            File.Delete(path);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"WARNING: Failed to delete {path}: {ex.Message}");
        }
    }
}

/// <summary>
/// Deletes a directory and all its contents if it exists.
/// </summary>
/// <param name="path">The directory path to delete.</param>
/// <param name="usePowerShell">
/// If true, uses PowerShell 7 for deletion which handles long paths on Windows.
/// Useful for node_modules directories.
/// </param>
static void DeleteDirectoryIfExists(string path)
{
    if (!Directory.Exists(path))
    {
        return;
    }

    try
    {
        Directory.Delete(path, true);

        // Verify and wait for filesystem to settle
        int retries = 10;

        while (Directory.Exists(path) && (retries > 0))
        {
            Thread.Sleep(100);
            retries--;
        }

        if (Directory.Exists(path))
        {
            Console.WriteLine($"WARNING: Directory {path} still exists after deletion attempt");
        }
    }
    catch (Exception ex)
    {
        Console.WriteLine($"WARNING: Failed to delete {path}: {ex.Message}");
    }
}

/// <summary>
/// Deletes all files within a directory recursively, but keeps the directory structure.
/// </summary>
/// <param name="path">The directory whose contents should be deleted.</param>
static void DeleteDirectoryContentsIfExists(string path)
{
    if (Directory.Exists(path))
    {
        try
        {
            foreach (string file in Directory.GetFiles(path, "*", SearchOption.AllDirectories))
            {
                File.Delete(file);
            }
        }
        catch
        {
            // Files may be locked - continue
        }
    }
}

/// <summary>
/// Increments the version number in Directory.Build.props.
/// For publish builds, checks NuGet for the latest version and increments appropriately.
/// For non-publish builds, simply increments the build number.
/// </summary>
/// <param name="repoRoot">The repository root containing Directory.Build.props.</param>
/// <param name="publish">If true, prepares a release version (3-digit, checks NuGet).</param>
/// <returns>The new version string.</returns>
static async Task<string> BumpVersionAsync(string repoRoot, bool publish)
{
    string directoryBuildPropsPath = Path.Combine(repoRoot, "Directory.Build.props");
    XDocument propsContent = XDocument.Load(directoryBuildPropsPath);

    string? currentVersion = propsContent.Root?.Element("PropertyGroup")?.Element("GeoBlazorVersion")?.Value;

    if (string.IsNullOrEmpty(currentVersion))
    {
        throw new Exception("Could not read GeoBlazorVersion from Directory.Build.props");
    }

    // Parse version: major.minor.patch.build-beta-betaVersion
    Match match = Regex.Match(currentVersion, @"(\d+)\.(\d+)\.(\d+)\.?(\d*)?-?(beta)?-?(\d*)?");

    if (!match.Success)
    {
        throw new Exception($"Could not parse version: {currentVersion}");
    }

    int majorVersion = int.Parse(match.Groups[1].Value);
    int minorVersion = int.Parse(match.Groups[2].Value);
    int patchVersion = int.Parse(match.Groups[3].Value);

    int buildVersion = match.Groups[4].Success && !string.IsNullOrEmpty(match.Groups[4].Value)
        ? int.Parse(match.Groups[4].Value)
        : 0;
    bool isBeta = match.Groups[5].Success && !string.IsNullOrEmpty(match.Groups[5].Value);

    int betaVersion = match.Groups[6].Success && !string.IsNullOrEmpty(match.Groups[6].Value)
        ? int.Parse(match.Groups[6].Value)
        : 0;

    string newVersion;

    if (publish)
    {
        if (isBeta)
        {
            throw new Exception(
                "Cannot publish a beta version. Please update the version in Directory.Build.props to a release version.");
        }

        // Check the latest version on NuGet.org
        string packageName = "dymaptic.geoblazor";
        string nugetUrl = $"https://azuresearch-usnc.nuget.org/query?q={packageName}&prerelease=false";

        using HttpClient httpClient = new();
        string response = await httpClient.GetStringAsync(nugetUrl);
        using JsonDocument doc = JsonDocument.Parse(response);

        string? latestVersion = null;

        if (doc.RootElement.TryGetProperty("data", out JsonElement data) && (data.GetArrayLength() > 0))
        {
            // Find the highest version
            latestVersion = data.EnumerateArray()
                .Select(d => d.GetProperty("version").GetString())
                .Where(v => v != null)
                .OrderByDescending(v =>
                    Version.TryParse(v!.Split('-')[0], out Version? ver) ? ver : new Version(0, 0, 0))
                .FirstOrDefault();
        }

        if (string.IsNullOrEmpty(latestVersion))
        {
            throw new Exception("Could not determine latest version from NuGet API.");
        }

        Match nugetMatch = Regex.Match(latestVersion, @"(\d+)\.(\d+)\.(\d+)\.?(\d*)?(-beta-)?(\d*)?");
        int nugetMajor = int.Parse(nugetMatch.Groups[1].Value);
        int nugetMinor = int.Parse(nugetMatch.Groups[2].Value);
        int nugetPatch = int.Parse(nugetMatch.Groups[3].Value);

        if ((nugetMajor > majorVersion) ||
            ((nugetMajor == majorVersion) && (nugetMinor > minorVersion)) ||
            ((nugetMajor == majorVersion) && (nugetMinor == minorVersion) && (nugetPatch > patchVersion)))
        {
            throw new Exception(
                "Version in NuGet is greater than local version. Please update the version in Directory.Build.props to match the latest version on Nuget.org.");
        }

        if ((nugetMajor == majorVersion) && (nugetMinor == minorVersion) && (nugetPatch == patchVersion))
        {
            // Increment the patch version for release
            newVersion = $"{majorVersion}.{minorVersion}.{patchVersion + 1}";
        }
        else
        {
            // Version is already higher than NuGet, just remove build number
            newVersion = $"{majorVersion}.{minorVersion}.{patchVersion}";
        }
    }
    else
    {
        // For non-release builds, increment the build number
        if (isBeta)
        {
            newVersion = $"{majorVersion}.{minorVersion}.{patchVersion}.{buildVersion}-beta-{betaVersion + 1}";
        }
        else
        {
            newVersion = $"{majorVersion}.{minorVersion}.{patchVersion}.{buildVersion + 1}";
        }
    }

    return newVersion;
}

/// <summary>
/// Reads the current version element from a Directory.Build.props file without modifying it.
/// </summary>
static string ReadCurrentVersion(string propsPath, string elementName)
{
    XDocument props = XDocument.Load(propsPath);

    return props.Root?.Element("PropertyGroup")?.Element(elementName)?.Value ?? "";
}

