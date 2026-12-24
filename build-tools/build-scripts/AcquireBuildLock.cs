#!/usr/bin/env dotnet

// AcquireBuildLock - Atomic build lock acquisition
// =================================================
// Atomically checks whether a time-based lock file is stale and acquires it
// if so, using exclusive file access to prevent races in parallel MSBuild.
//
// When the lock is acquired, a companion ".running" marker file is also created
// atomically. This allows other projects to wait for the build step to complete
// by polling for the marker file's removal (see WaitForBuildComplete).
//
// Usage: dotnet AcquireBuildLock.cs <lock-file-path> [stale-minutes] [configuration] [wait-seconds]
//
// Arguments:
//   <lock-file-path>   Path to the lock file
//   [stale-minutes]    Minutes before the lock is considered stale (default: 5)
//   [configuration]    Build configuration associated with the lock (default: unknown)
//   [wait-seconds]     Retry budget when another build is active (default: 0, no waiting)
//
// Exit codes:
//   0  Lock acquired for a new or changed configuration — caller owns `.running`
//   1  Fresh same-configuration lock acquired — caller owns `.running`
//   2  Another build is active — caller should wait and reacquire

if (args.Length < 1 || args[0] is "-h" or "--help")
{
    Console.WriteLine("Usage: dotnet AcquireBuildLock.cs <lock-file-path> [stale-minutes] [configuration] [wait-seconds]");
    Console.WriteLine();
    Console.WriteLine("Exit codes:");
    Console.WriteLine("  0  Lock acquired (proceed)");
    Console.WriteLine("  1  Fresh same-configuration lock acquired (proceed)");
    Console.WriteLine("  2  Build active (wait and reacquire)");
    return args.Length > 0 ? 0 : 1;
}

string lockFilePath = args[0];
string runningFilePath = lockFilePath + ".running";
int staleMinutes = args.Length > 1 && int.TryParse(args[1], out int m) ? m : 5;
string configuration = args.Length > 2 ? args[2] : "unknown";
configuration = configuration.Equals("release", StringComparison.OrdinalIgnoreCase) ? "Release" : "Debug";
int waitSeconds = args.Length > 3 && int.TryParse(args[3], out int w) ? w : 0;

RetryAcquisition:
try
{
    string? dir = Path.GetDirectoryName(lockFilePath);
    if (!string.IsNullOrEmpty(dir) && !Directory.Exists(dir))
        Directory.CreateDirectory(dir);

    // FileShare.None = exclusive lock; concurrent callers get IOException
    using var fs = new FileStream(lockFilePath,
        FileMode.OpenOrCreate,
        FileAccess.ReadWrite,
        FileShare.None);

    using var reader = new StreamReader(fs, leaveOpen: true);
    string content = reader.ReadToEnd().Trim();

    // A running build owns the output regardless of configuration. The caller waits for it and then runs ESBuild,
    // so a waiting configuration change is applied after the active build rather than racing it.
    if (File.Exists(runningFilePath))
    {
        if (waitSeconds <= 0) return 2;

        fs.Dispose();
        if (!WaitForBuildCompletion(runningFilePath, staleMinutes, waitSeconds)) return 2;
        goto RetryAcquisition;
    }

    string[] lockLines = content.Split('\n', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);
    string lockedConfiguration = lockLines.Length > 1 ? lockLines[1] : "unknown";

    if (!string.IsNullOrEmpty(content) &&
        DateTime.TryParse(lockLines[0], out DateTime lastWrite) &&
        string.Equals(lockedConfiguration, configuration, StringComparison.OrdinalIgnoreCase) &&
        (DateTime.Now - lastWrite).TotalMinutes < staleMinutes)
    {
        // Same-configuration callers also own a marker while ESBuild performs its no-op check.
        File.WriteAllText(runningFilePath, DateTime.Now.ToString("o"));
        return 1;
    }

    // Stale or missing — we win, stamp it
    fs.SetLength(0);
    using var writer = new StreamWriter(fs);
    writer.Write(DateTime.Now.ToString("o"));
    writer.WriteLine();
    writer.Write(configuration);
    writer.Flush();

    // Create .running marker so other projects can wait for completion
    File.WriteAllText(runningFilePath, DateTime.Now.ToString("o"));

    return 0;
}
catch (IOException)
{
    // Another process is acquiring the lock — wait and retry rather than running without ownership.
    if (waitSeconds <= 0) return 2;
    if (!WaitForBuildCompletion(runningFilePath, staleMinutes, waitSeconds)) return 2;
    goto RetryAcquisition;
}

static bool WaitForBuildCompletion(string runningFilePath, int staleMinutes, int waitSeconds)
{
    var deadline = DateTime.UtcNow.AddSeconds(waitSeconds);

    while (File.Exists(runningFilePath))
    {
        var age = DateTime.UtcNow - File.GetLastWriteTimeUtc(runningFilePath);
        if (age.TotalMinutes > staleMinutes)
        {
            Console.WriteLine("Removing a genuinely stale ESBuild marker before reacquiring.");
            File.Delete(runningFilePath);
            return true;
        }

        if (DateTime.UtcNow >= deadline)
        {
            Console.Error.WriteLine($"Timed out after {waitSeconds}s with a fresh ESBuild marker; not building without it.");
            return false;
        }

        Console.WriteLine("Waiting for the active ESBuild to complete before reacquiring...");
        Thread.Sleep(500);
    }

    return true;
}
