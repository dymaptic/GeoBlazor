using Polly;
using System.Diagnostics;
using System.Text.RegularExpressions;


namespace Utilities;

public static partial class ProcessRunner
{
    /// <summary>
    ///     Resolves an executable the same way the process-start path does, so a failure can report whether the
    ///     name is findable on PATH at all. Returns the first match, or null when PATH holds none.
    /// </summary>
    private static string? ResolveExecutableOnPath(string fileName)
    {
        if (fileName.Contains(Path.DirectorySeparatorChar) || fileName.Contains('/'))
        {
            return File.Exists(fileName) ? fileName : null;
        }

        string[] extensions = [string.Empty, ".exe"];

        foreach (string rawPath in (Environment.GetEnvironmentVariable("PATH") ?? string.Empty)
                     .Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
        {
            string directory = rawPath.Trim().Trim('"');
            if (directory.Length == 0)
            {
                continue;
            }

            foreach (string extension in extensions)
            {
                try
                {
                    string candidate = Path.Combine(directory, fileName + extension);
                    if (File.Exists(candidate))
                    {
                        return candidate;
                    }
                }
                catch (ArgumentException)
                {
                    // a malformed PATH entry is not the executable we are looking for
                }
            }
        }

        return null;
    }

    /// <summary>
    ///     Resolves a bare executable name to a full path, falling back to well-known install locations when PATH
    ///     cannot answer. A host process can inherit a PATH that omits these directories entirely (an agent or
    ///     CI shell that trims PATH leaves a child with a handful of entries), and every bare-name spawn then fails
    ///     with Win32 error 2 before the child is created. Since this tool only ever spawns PowerShell and the .NET
    ///     host, absolute fallbacks are enough to make it independent of the caller's PATH.
    /// </summary>
    private static string ResolveExecutable(string fileName)
    {
        if (ResolveExecutableOnPath(fileName) is { } onPath)
        {
            return onPath;
        }

        IEnumerable<string> candidates = Path.GetFileNameWithoutExtension(fileName).ToLowerInvariant() switch
        {
            "pwsh" or "powershell" =>
            [
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
                    "PowerShell", "7", "pwsh.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "Microsoft", "WindowsApps", "pwsh.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
                    ".dotnet", "tools", "pwsh.exe"),
                Path.Combine(Environment.SystemDirectory, "WindowsPowerShell", "v1.0", "powershell.exe")
            ],
            "dotnet" =>
            [
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
                    "dotnet", "dotnet.exe"),
                Path.Combine(Environment.GetEnvironmentVariable("DOTNET_ROOT") ?? string.Empty, "dotnet.exe"),
                Path.Combine(Environment.GetEnvironmentVariable("DOTNET_ROOT(x86)") ?? string.Empty,
                    "dotnet.exe")
            ],
            _ => []
        };

        foreach (string candidate in candidates.Where(c => !string.IsNullOrWhiteSpace(c)))
        {
            try
            {
                if (File.Exists(candidate))
                {
                    Trace.WriteLine($"Resolved '{fileName}' to '{candidate}' (not on PATH).");

                    return candidate;
                }
            }
            catch (ArgumentException)
            {
                // ignore a candidate the environment cannot express
            }
        }

        return fileName;
    }

    /// <summary>
    ///     Builds the PATH handed to a child process: whatever this process already has, plus the standard Windows
    ///     toolchain directories. A trimmed PATH is the failure this guards against - the child starts but reports
    ///     "The term 'npm' is not recognized" - and duplicate or missing entries are harmless for a lookup.
    /// </summary>
    private static string BuildChildPath()
    {
        string programFiles = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);

        // The machine and user PATHs come from the registry, so they hold the real toolchain locations (including
        // version managers that never appear in Program Files, e.g. nvm-windows' C:\nvm4w\nodejs). The well-known
        // directories stay as a last resort for a machine whose user PATH has been emptied.
        List<string> sources =
        [
            Environment.GetEnvironmentVariable("PATH", EnvironmentVariableTarget.Machine) ?? string.Empty,
            Environment.GetEnvironmentVariable("PATH", EnvironmentVariableTarget.User) ?? string.Empty,
            Environment.GetEnvironmentVariable("PATH") ?? string.Empty,
            Path.Combine(programFiles, "nodejs"),
            Path.Combine(programFiles, "dotnet"),
            Path.Combine(programFiles, "PowerShell", "7"),
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Microsoft", "WindowsApps"),
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
                ".dotnet", "tools")
        ];

        return string.Join(';', sources
            .SelectMany(source => source.Split(';', StringSplitOptions.RemoveEmptyEntries))
            .Select(entry => entry.Trim().Trim('"'))
            .Where(entry => entry.Length > 0)
            .Distinct(StringComparer.OrdinalIgnoreCase));
    }

    public static bool FormatOutput =>
        !string.Equals(Environment.GetEnvironmentVariable("FORMAT_OUTPUT"), "false", StringComparison.OrdinalIgnoreCase);

    /// <summary>
    ///     Runs an npm command using PowerShell 7 for cross-platform compatibility.
    ///     Output is captured and also written to the Trace listeners.
    /// </summary>
    /// <param name="workingDirectory">The directory to run the command in.</param>
    /// <param name="command">The npm command (e.g., "install", "run build").</param>
    /// <param name="environmentVariables">Environment variables to set for the process.</param>
    /// <param name="cancellationToken">Cancellation token to cancel the operation.</param>
    /// <param name="args">Additional arguments to pass to the command.</param>
    public static Task RunNpmCommand(string workingDirectory, string command,
        Dictionary<string, string>? environmentVariables = null,
        CancellationToken cancellationToken = default, params IEnumerable<string> args)
    {
        return RunCommand(workingDirectory, "pwsh", "-Command",
            environmentVariables, cancellationToken,
            ["ERR!"],
            $"\"npm {command} {string.Join(" ", args.Where(a => !string.IsNullOrWhiteSpace(a)))}\"");
    }

    /// <summary>
    ///     Runs a dotnet command without capturing output.
    /// </summary>
    /// <param name="workingDirectory">The working directory for the command.</param>
    /// <param name="command">The dotnet command (e.g., "build", "restore", "clean").</param>
    /// <param name="environmentVariables">Environment variables to set for the process.</param>
    /// <param name="cancellationToken">Cancellation token to cancel the operation.</param>
    /// <param name="args">Additional arguments to pass to the command.</param>
    public static Task RunDotnetCommand(string workingDirectory, string command,
        Dictionary<string, string>? environmentVariables = null,
        CancellationToken cancellationToken = default, params IEnumerable<string> args)
    {
        // make sure there is a space after the word "Error" to avoid false positives on output like "0 Error(s)"
        return RunCommand(workingDirectory, "dotnet", command, environmentVariables, cancellationToken,
            ["Build FAILED", "Error "], args);
    }

    /// <summary>
    ///     Runs a dotnet command without capturing output.
    /// </summary>
    /// <param name="workingDirectory">The working directory for the command.</param>
    /// <param name="fileName">The executable file name (e.g., "dotnet").</param>
    /// <param name="command">The dotnet command (e.g., "build", "restore", "clean").</param>
    /// <param name="environmentVariables">Environment variables to set for the process.</param>
    /// <param name="cancellationToken">Cancellation token to cancel the operation.</param>
    /// <param name="failureTriggerWords">Words in output that should trigger a failure.</param>
    /// <param name="args">Additional arguments to pass to the command.</param>
    public static async Task RunCommand(string workingDirectory, string fileName, string command,
        Dictionary<string, string>? environmentVariables, CancellationToken cancellationToken,
        string[] failureTriggerWords, params IEnumerable<string> args)
    {
        Stopwatch sw = new();
        sw.Start();
        string arguments = $"{command} {string.Join(" ", args.Where(a => !string.IsNullOrWhiteSpace(a)))}";

        int windowWidth = GbCli.GetWindowWidth();
        environmentVariables ??= [];
        environmentVariables["CONSOLE_WIDTH"] = windowWidth.ToString();

        try
        {
            ProcessStartInfo psi = new()
            {
                FileName = fileName,
                Arguments = arguments,
                WorkingDirectory = workingDirectory,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardError = true,
                RedirectStandardOutput = true
            };

            foreach (KeyValuePair<string, string> kvp in environmentVariables)
            {
                psi.Environment[kvp.Key] = kvp.Value;
            }

            psi.FileName = ResolveExecutable(psi.FileName);

            // Set last, so a caller-supplied PATH is merged rather than replaced. The host process (an agent or CI
            // shell that trims PATH) can leave this one with only a handful of entries, and the child then starts
            // but cannot find npm, dotnet, or PowerShell. Every entry that exists is kept, so this only ever adds.
            psi.Environment["PATH"] = BuildChildPath();

            await LaunchResilientTask($"dotnet {arguments}", async _ =>
            {
                Process? process;

                try
                {
                    process = Process.Start(psi);
                }
                catch (Exception ex)
                {
                    // Process.Start reports "The system cannot find the file specified" for several distinct causes
                    // (unresolvable FileName, a working directory that does not exist, an invalid parent current
                    // directory). Log every input the decision depends on, plus the Win32 code, so the cause is
                    // identified from the log instead of by guessing.
                    Trace.WriteLine($"PROCESS START FAILED: file='{psi.FileName}' args='{psi.Arguments}' "
                        + $"cwd='{psi.WorkingDirectory}' cwdExists={Directory.Exists(psi.WorkingDirectory)} "
                        + $"processCwd='{Environment.CurrentDirectory}' processCwdExists={Directory.Exists(Environment.CurrentDirectory)} "
                        + $"resolvedOnPath='{ResolveExecutableOnPath(psi.FileName)}' "
                        + $"win32Code={(ex as System.ComponentModel.Win32Exception)?.NativeErrorCode} "
                        + $"exception={ex.GetType().Name}: {ex.Message}");

                    throw;
                }
                bool lineWasEmpty = false;
                bool failureTriggered = false;
                string? failureTriggerWord = null;

                if (process != null)
                {
                    process.OutputDataReceived += (_, e) =>
                    {
                        if (e.Data != null)
                        {
                            string line = e.Data;

                            if (FormatOutput)
                            {
                                WriteFormattedLine(line, lineWasEmpty, windowWidth);
                            }
                            else
                            {
                                Console.WriteLine(line);
                            }

                            lineWasEmpty = string.IsNullOrEmpty(line);

                            foreach (string triggerWord in failureTriggerWords)
                            {
                                if (e.Data.Contains(triggerWord, StringComparison.OrdinalIgnoreCase))
                                {
                                    failureTriggered = true;
                                    failureTriggerWord = triggerWord;
                                }
                            }
                        }
                    };

                    process.ErrorDataReceived += (_, e) =>
                    {
                        if (e.Data != null)
                        {
                            if (FormatOutput)
                            {
                                Console.ForegroundColor = ConsoleColor.Red;
                                Console.WriteLine($"| {e.Data}");
                                Console.ResetColor();
                            }
                            else
                            {
                                Console.WriteLine(e.Data);
                            }

                            foreach (string triggerWord in failureTriggerWords)
                            {
                                if (e.Data.Contains(triggerWord, StringComparison.OrdinalIgnoreCase))
                                {
                                    failureTriggered = true;
                                    failureTriggerWord = triggerWord;
                                }
                            }
                        }
                    };

                    process.BeginOutputReadLine();
                    process.BeginErrorReadLine();

                    await process.WaitForExitAsync(cancellationToken);

                    if (failureTriggered)
                    {
                        throw new TaskFailureException($"Detected failure word '{failureTriggerWord}' in output of process {psi.FileName} {psi.Arguments}.");
                    }

                    if (!process.HasExited)
                    {
                        process.Kill(true);
                    }

                    if (process.ExitCode != 0)
                    {
                        throw new Exception($"Error code {process.ExitCode} for process {psi.FileName} {psi.Arguments
                        }");
                    }
                }
            }, cancellationToken);
        }
        finally
        {
            sw.Stop();

            Console.WriteLine($"Process {fileName} {arguments} completed in {sw.Elapsed.Minutes}m {sw.Elapsed.Seconds
            }s.");
        }
    }

    private static async Task LaunchResilientTask(string taskName, Func<ResilienceContext, ValueTask> task,
        CancellationToken cancellationToken)
    {
        ResilienceContext context = ResilienceContextPool.Shared.Get(
            new ResilienceContextCreationArguments(taskName, null, cancellationToken));
        await ResilienceSetup.AppRetryPipeline.ExecuteAsync(task, context);

        ResilienceContextPool.Shared.Return(context);
    }

    private static void WriteFormattedLine(string line, bool lineWasEmpty, int windowWidth)
    {
        Console.Write("| ");
        int lineSpace = windowWidth - 3;

        if (stepHeaderRegex.Match(line) is { Success: true } headerMatch && lineWasEmpty)
        {
            string indents = headerMatch.Groups["indents"].Value;

            Console.BackgroundColor = (indents.Length == 0 ? 0 : indents.Length / 2) switch
            {
                0 => ConsoleColor.DarkBlue,
                1 => ConsoleColor.DarkGreen,
                _ => ConsoleColor.DarkYellow
            };
            Console.ForegroundColor = ConsoleColor.White;
            string header = headerMatch.Groups["header"].Value;
            string timestamp = headerMatch.Groups["timestamp"].Value;
            int buffer = windowWidth - indents.Length - header.Length - timestamp.Length - 3;

            while (buffer < 0)
            {
                buffer += windowWidth;
            }

            Console.Write($"{indents}{header}{new string(' ', buffer)}{timestamp}");
            Console.ResetColor();
            Console.WriteLine();
        }
        else if (stepFooterRegex.Match(line) is { Success: true } footerMatch)
        {
            string indents = footerMatch.Groups["indents"].Value;

            Console.BackgroundColor = (indents.Length == 0 ? 0 : indents.Length / 2) switch
            {
                0 => ConsoleColor.Blue,
                1 => ConsoleColor.Green,
                _ => ConsoleColor.Yellow
            };
            Console.BackgroundColor = ConsoleColor.DarkGray;
            Console.ForegroundColor = ConsoleColor.White;
            string footer = footerMatch.Groups["footer"].Value;
            int buffer = windowWidth - indents.Length - footer.Length - 3;

            while (buffer < 0)
            {
                buffer += windowWidth;
            }

            Console.Write($"{indents}{footer}{new string(' ', buffer)}");
            Console.ResetColor();
            Console.WriteLine();
        }
        else
        {
            while (line.Length > lineSpace)
            {
                Console.WriteLine(line[..lineSpace]);
                Console.Write("|  ");
                line = line[lineSpace..];
            }

            Console.WriteLine(line);
        }
    }

    [GeneratedRegex(@"^(?<indents>[|\s]*?)(?<header>\d+\.\s.*?)\s*(?<timestamp>[\d\:]+)", RegexOptions.Compiled)]
    private static partial Regex StepHeaderRegex();

    [GeneratedRegex(@"^(?<indents>[|\s]*?)(?<footer>Step \d+ completed in .*?)\s*$", RegexOptions.Compiled)]
    private static partial Regex StepFooterRegex();

    private static readonly Regex stepHeaderRegex = StepHeaderRegex();
    private static readonly Regex stepFooterRegex = StepFooterRegex();
}

public class TaskFailureException(string message) : Exception(message);