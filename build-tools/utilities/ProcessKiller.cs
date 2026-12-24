using System.Diagnostics;


namespace Utilities;

public static class ProcessKiller
{
    /// <summary>
    /// Stops processes that loaded a module with the given file name from under <paramref name="rootDirectory" />.
    /// Processes loading the same module from another checkout are left running, so parallel sessions and IDEs are
    /// not disturbed. Each kill is logged with the process id and the module path that matched.
    /// </summary>
    public static bool KillProcessesLoadingModuleUnderRoot(string fileName, string rootDirectory)
    {
        string normalizedRoot = Path.GetFullPath(rootDirectory);

        if (!normalizedRoot.EndsWith(Path.DirectorySeparatorChar)
            && !normalizedRoot.EndsWith(Path.AltDirectorySeparatorChar))
        {
            normalizedRoot += Path.DirectorySeparatorChar;
        }

        bool killed = false;

        foreach (Process process in Process.GetProcesses())
        {
            string processName;

            try
            {
                processName = process.ProcessName;
            }
            catch
            {
                continue;
            }

            string? matchingModule;

            try
            {
                matchingModule = process.Modules.Cast<ProcessModule>()
                    .Select(module => module.FileName)
                    .FirstOrDefault(modulePath =>
                        Path.GetFileName(modulePath).Equals(fileName, StringComparison.OrdinalIgnoreCase)
                        && IsUnderDirectory(modulePath, normalizedRoot));
            }
            catch (Exception ex)
            {
                if (ShouldLogModuleEnumerationFailure(processName))
                {
                    Console.WriteLine(
                        $"Could not enumerate modules for process {process.Id} ({processName}): {ex.Message}");
                }

                continue;
            }

            if (matchingModule is null) continue;

            try
            {
                Console.WriteLine(
                    $"Stopping process {process.Id} ({processName}) — loaded {matchingModule}");
                process.Kill();
                killed = true;
                process.WaitForExit(5_000);
            }
            catch
            {
                // The process exited between inspection and termination, or access was denied.
            }
        }

        return killed;
    }

    private static bool ShouldLogModuleEnumerationFailure(string processName)
    {
        return processName.Equals("VBCSCompiler", StringComparison.OrdinalIgnoreCase)
            || processName.Equals("dotnet", StringComparison.OrdinalIgnoreCase)
            || processName.Equals("testhost", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsUnderDirectory(string filePath, string normalizedRootWithSeparator)
    {
        string fullPath = Path.GetFullPath(filePath);
        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        return fullPath.StartsWith(normalizedRootWithSeparator, comparison);
    }
}