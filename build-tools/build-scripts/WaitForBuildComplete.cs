#!/usr/bin/env dotnet

// WaitForBuildComplete - Wait for a parallel build step to finish
// ===============================================================
// Polls for the removal of a ".running" marker file created by AcquireBuildLock.
// Used by projects that did NOT acquire the build lock to wait for the project
// that DID acquire it to finish running ESBuild (or similar build step).
//
// Usage: dotnet WaitForBuildComplete.cs <running-file-path> [timeout-seconds]
//
// Arguments:
//   <running-file-path>   Path to the .running marker file
//   [timeout-seconds]     Max seconds to wait (default: 120)
//
// Exit codes:
//   0  Build step completed (marker file removed)
//   2  Timed out or marker was stale — caller must reacquire before building

if (args.Length < 1 || args[0] is "-h" or "--help")
{
    Console.WriteLine("Usage: dotnet WaitForBuildComplete.cs <running-file-path> [timeout-seconds]");
    Console.WriteLine();
    Console.WriteLine("Exit codes:");
    Console.WriteLine("  0  Build step completed (marker removed)");
    Console.WriteLine("  2  Timed out or stale marker (reacquire before building)");
    return args.Length > 0 ? 0 : 1;
}

string runningFilePath = args[0];
int timeoutSeconds = args.Length > 1 && int.TryParse(args[1], out int t) ? t : 120;
const int staleMinutes = 5;

// If the marker file doesn't exist, the build step already completed (or was never started)
if (!File.Exists(runningFilePath))
{
    return 0;
}

// Check immediately if the marker is stale (e.g., previous build crashed without cleanup)
try
{
    var age = DateTime.UtcNow - File.GetLastWriteTimeUtc(runningFilePath);
    if (age.TotalMinutes > staleMinutes)
    {
        Console.WriteLine($"Marker file {Path.GetFileName(runningFilePath)} is stale ({age.TotalMinutes:F0} min old). Removing it and proceeding.");
        File.Delete(runningFilePath);
        return 0;
    }
}
catch
{
    // File may have been deleted between exists check and age check
    return 0;
}

Console.WriteLine($"Waiting for build step to complete (marker: {Path.GetFileName(runningFilePath)})...");

var deadline = DateTime.UtcNow.AddSeconds(timeoutSeconds);
int pollMs = 500;

while (File.Exists(runningFilePath))
{
    if (DateTime.UtcNow >= deadline)
    {
        var age = DateTime.UtcNow - File.GetLastWriteTimeUtc(runningFilePath);
        if (age.TotalMinutes <= staleMinutes)
        {
            Console.WriteLine($"Timed out after {timeoutSeconds}s, but the marker is still fresh. The caller must reacquire.");
            return 2;
        }

        Console.WriteLine("Removing a genuinely stale marker. The caller must still reacquire before building.");
        try { File.Delete(runningFilePath); } catch { }
        return 2;
    }

    Thread.Sleep(pollMs);
}

Console.WriteLine("Build step completed.");
return 0;
