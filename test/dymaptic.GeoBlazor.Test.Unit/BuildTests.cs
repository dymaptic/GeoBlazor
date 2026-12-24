using System.Diagnostics;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Xml;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestCategory("AutomationExclude")]
[CICondition(ConditionMode.Exclude)]
[TestClass]
public sealed class BuildTests
{
    private static string CorePackagePath => Path.Combine(repositoryRootDirectory,
        $"dymaptic.GeoBlazor.{_currentVersion}.nupkg");
    private static string OS => OperatingSystem.IsWindows() ? "win" : OperatingSystem.IsLinux() ? "linux" : "osx";
    private static string Architecture => RuntimeInformation.OSArchitecture.ToString().ToLowerInvariant();
    private static string BuildScriptsFolder => Path.Combine(repositoryRootDirectory, "build-tools",
        $"{OS}-{Architecture}");

    [ClassInitialize]
    public static void ClassInit(TestContext context)
    {
        _currentVersion = GetCoreVersion();

        // Back up packages if they exist
        if (File.Exists(CorePackagePath))
        {
            File.Copy(CorePackagePath, CorePackagePath + ".bak", true);
        }
    }

    [ClassCleanup]
    public static void ClassCleanup()
    {
        // Restore backed up packages
        if (File.Exists(CorePackagePath + ".bak") && !File.Exists(CorePackagePath))
        {
            File.Copy(CorePackagePath + ".bak", CorePackagePath, true);
            File.Delete(CorePackagePath + ".bak");
        }
    }

    [TestInitialize]
    public void TestInit()
    {
        _logger = new ProcessLogger();

        // Clean up any existing packages
        File.Delete(CorePackagePath);
    }

    [TestCleanup]
    public void TestCleanup()
    {
        Console.Write(_logger.Log);
        Console.Error.Write(_logger.ErrorLog);
    }

    [TestMethod]
    [CICondition(ConditionMode.Exclude)]
    public void RunCoreBuildInReleaseModeAndGeneratePackage()
    {
        StartBuild("Release", true);
        Assert.IsTrue(File.Exists(CorePackagePath));
    }

    [TestMethod]
    [CICondition(ConditionMode.Exclude)]
    public void RunCoreBuildInDevelopmentMode()
    {
        StartBuild("Development", false);
        Assert.IsFalse(File.Exists(CorePackagePath));
    }

    [TestMethod]
    [CICondition(ConditionMode.Exclude)]
    public void RunCoreBuildInReleaseModeWithCustomVersion()
    {
        string packagePath =
            Path.Combine(repositoryRootDirectory, "dymaptic.GeoBlazor.3.0.0.nupkg");

        try
        {
            StartBuild("Release", true, "3.0.0");
            Assert.IsTrue(File.Exists(packagePath));
        }
        finally
        {
            File.Delete(packagePath);
        }
    }

    private static string GetCoreVersion()
    {
        XmlDocument doc = new();
        doc.Load(propsFilePath);
        XmlNode? versionNode = doc.SelectSingleNode("//Project/PropertyGroup/GeoBlazorVersion");

        if ((versionNode == null) || string.IsNullOrWhiteSpace(versionNode.InnerText))
        {
            throw new InvalidOperationException("Could not find GeoBlazorVersion in Directory.Build.props");
        }

        return versionNode.InnerText.Trim();
    }

    private void StartBuild(string configuration, bool generatePackage, string? version = null)
    {
        version ??= _currentVersion;

        string arguments =
            $"-c {configuration} -v {version} {(generatePackage ? "-pkg " : "")} -bl";

        ProcessStartInfo startInfo = new()
        {
            FileName = "dotnet",
            Arguments = $"{Path.Combine(BuildScriptsFolder, "GeoBlazorBuild.dll")} -- {arguments}",
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            WorkingDirectory = repositoryRootDirectory
        };

        Process? process = Process.Start(startInfo);

        if (process == null)
        {
            Assert.Fail("Failed to start build process");

            return;
        }

        process.OutputDataReceived += (sender, e) =>
        {
            if (e.Data != null)
            {
                _logger.WriteLine(e.Data);
            }
        };

        process.ErrorDataReceived += (sender, e) =>
        {
            if (e.Data != null)
            {
                _logger.WriteErrorLine(e.Data);
            }
        };
        process.BeginOutputReadLine();
        process.BeginErrorReadLine();
        process.WaitForExit();

        if (process.ExitCode != 0)
        {
            Assert.Fail($"Build process failed with exit code {process.ExitCode}");
        }
    }

    private static readonly string currentAssemblyDirectory =
        Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)!;
    private static readonly string currentProjectDirectory =
        Path.GetFullPath(Path.Combine(currentAssemblyDirectory, "../../../"));
    private static readonly string repositoryRootDirectory =
        Path.GetFullPath(Path.Combine(currentProjectDirectory, "../../"));
    private static readonly string propsFilePath =
        Path.Combine(repositoryRootDirectory, "Directory.Build.props");
    private static string _currentVersion = string.Empty;
    private static ProcessLogger _logger = new();
}

public class ProcessLogger
{
    public StringBuilder Log = new();
    public StringBuilder ErrorLog = new();

    public void WriteLine(string? message)
    {
        Log.AppendLine(message);
    }

    public void WriteErrorLine(string? message)
    {
        ErrorLog.AppendLine(message);
    }
}