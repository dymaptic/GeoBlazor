using System.Text.Json.Nodes;

namespace dymaptic.GeoBlazor.Test.Automation;

[TestClass]
public class LicenseKeyConfigurationTests
{
    [TestMethod]
    public void GetConfiguredWebAppLicenseKey_UsesStandardProEnvironmentVariable()
    {
        const string licenseKey = "test-key-from-environment";
        IConfiguration configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["GEOBLAZOR_LICENSE_KEY"] = licenseKey
            })
            .Build();

        string? result = TestConfig.GetConfiguredWebAppLicenseKey(configuration, proAvailable: true);

        Assert.AreEqual(licenseKey, result);
    }

    [TestMethod]
    public void GetConfiguredWebAppLicenseKey_AcceptsProKeyFromDotEnvName()
    {
        IConfiguration configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["GEOBLAZOR_PRO_LICENSE_KEY"] = "pro-key-from-dotenv"
            })
            .Build();

        string? result = TestConfig.GetConfiguredWebAppLicenseKey(configuration, proAvailable: true);

        Assert.AreEqual("pro-key-from-dotenv", result);
    }

    [TestMethod]
    [DoNotParallelize]
    public void AddDotEnvFile_LoadsExactFileFromOverrideVariable()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-env-{Guid.NewGuid():N}");
        string envPath = Path.Combine(directoryPath, "custom.env");
        string emptyDirectory = Path.Combine(directoryPath, "empty");
        string? original = Environment.GetEnvironmentVariable("GEOBLAZOR_ENV_FILE");

        try
        {
            Directory.CreateDirectory(emptyDirectory);
            File.WriteAllText(envPath, "GEOBLAZOR_PRO_LICENSE_KEY=x");
            Environment.SetEnvironmentVariable("GEOBLAZOR_ENV_FILE", envPath);

            IConfiguration configuration = new ConfigurationBuilder()
                .AddDotEnvFile(false, false, Path.Combine(emptyDirectory, "caller.cs"))
                .Build();

            Assert.AreEqual("x", configuration["GEOBLAZOR_PRO_LICENSE_KEY"]);
        }
        finally
        {
            Environment.SetEnvironmentVariable("GEOBLAZOR_ENV_FILE", original);
            Directory.Delete(directoryPath, true);
        }
    }

    [TestMethod]
    [DoNotParallelize]
    public void AddDotEnvFile_RejectsMissingOverrideFile()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-env-{Guid.NewGuid():N}");
        string? original = Environment.GetEnvironmentVariable("GEOBLAZOR_ENV_FILE");

        try
        {
            Directory.CreateDirectory(directoryPath);
            Environment.SetEnvironmentVariable("GEOBLAZOR_ENV_FILE", Path.Combine(directoryPath, "missing.env"));

            FileNotFoundException exception = Assert.ThrowsExactly<FileNotFoundException>(() =>
                new ConfigurationBuilder()
                    .AddDotEnvFile(true, false, Path.Combine(directoryPath, "caller.cs"))
                    .Build());

            Assert.Contains("GEOBLAZOR_ENV_FILE", exception.Message);
        }
        finally
        {
            Environment.SetEnvironmentVariable("GEOBLAZOR_ENV_FILE", original);
            Directory.Delete(directoryPath, true);
        }
    }

    [TestMethod]
    public void FindPrimaryCheckoutDirectory_SkipsNestedSubmoduleGitFiles()
    {
        string root = Path.Combine(Path.GetTempPath(), $"geoblazor-env-{Guid.NewGuid():N}");
        string primary = Path.Combine(root, "primary");
        string stack = Path.Combine(root, "stack");
        string relative = Path.Combine("GeoBlazor.Pro", "GeoBlazor", "test", "Automation");
        string gitRoot = Path.Combine(primary, ".git", "worktrees", "task");

        try
        {
            Directory.CreateDirectory(Path.Combine(primary, relative));
            Directory.CreateDirectory(Path.Combine(stack, relative));
            File.WriteAllText(Path.Combine(primary, relative, ".env"), "KEY=value");
            File.WriteAllText(Path.Combine(stack, ".git"), $"gitdir: {gitRoot}");
            File.WriteAllText(Path.Combine(stack, "GeoBlazor.Pro", ".git"),
                $"gitdir: {Path.Combine(gitRoot, "modules", "GeoBlazor.Pro")}");
            File.WriteAllText(Path.Combine(stack, "GeoBlazor.Pro", "GeoBlazor", ".git"),
                $"gitdir: {Path.Combine(gitRoot, "modules", "GeoBlazor.Pro", "modules", "GeoBlazor")}");

            Assert.AreEqual(Path.Combine(primary, relative),
                DotEnvFileSourceExtensions.FindPrimaryCheckoutDirectory(Path.Combine(stack, relative)));
        }
        finally
        {
            Directory.Delete(root, true);
        }
    }

    [TestMethod]
    public void FindPrimaryCheckoutDirectory_ResolvesRelativeGitDirectory()
    {
        string root = Path.Combine(Path.GetTempPath(), $"geoblazor-env-{Guid.NewGuid():N}");
        string primary = Path.Combine(root, "primary");
        string stack = Path.Combine(root, "stack");
        string relative = Path.Combine("test", "Automation");
        string gitRoot = Path.Combine(primary, ".git", "worktrees", "task");

        try
        {
            Directory.CreateDirectory(Path.Combine(primary, relative));
            Directory.CreateDirectory(Path.Combine(stack, relative));
            File.WriteAllText(Path.Combine(primary, relative, ".env"), "KEY=value");
            File.WriteAllText(Path.Combine(stack, ".git"),
                $"gitdir: {Path.GetRelativePath(stack, gitRoot)}");

            Assert.AreEqual(Path.Combine(primary, relative),
                DotEnvFileSourceExtensions.FindPrimaryCheckoutDirectory(Path.Combine(stack, relative)));
        }
        finally
        {
            Directory.Delete(root, true);
        }
    }

    [TestMethod]
    [DataRow(null)]
    [DataRow("")]
    [DataRow("   ")]
    public void GetConfiguredWebAppLicenseKey_ReturnsNullWhenNoKeyIsConfigured(string? value)
    {
        IConfiguration configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["GEOBLAZOR_LICENSE_KEY"] = value
            })
            .Build();

        string? result = TestConfig.GetConfiguredWebAppLicenseKey(configuration, proAvailable: true);

        Assert.IsNull(result,
            "A missing key must not throw: GeoBlazor runs without one and only asks the developer to register.");
    }

    [TestMethod]
    public void GetConfiguredWebAppLicenseKey_NormalizesQuotedEscapedCoreKey()
    {
        IConfiguration configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["GEOBLAZOR_CORE_LICENSE_KEY"] = "\"core\\u002Bkey\\u002Fvalue\\u003D\""
            })
            .Build();

        string? result = TestConfig.GetConfiguredWebAppLicenseKey(configuration, proAvailable: false);

        Assert.AreEqual("core+key/value=", result);
    }

    [TestMethod]
    public void ConfigureGeoBlazorLicenseKeysInProjectGraph_RestoresExactPriorState()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-license-graph-{Guid.NewGuid():N}");
        string rootProjectPath = Path.Combine(directoryPath, "Root", "Root.csproj");
        string childProjectPath = Path.Combine(directoryPath, "Child", "Child.csproj");
        string rootSecretsPath = Path.Combine(directoryPath, "secrets", "root.json");
        string childSecretsPath = Path.Combine(directoryPath, "secrets", "child.json");
        byte[] originalBytes = [0xEF, 0xBB, 0xBF, .."{\r\n  \"Unrelated\": \"preserved\"\r\n}"u8.ToArray()];

        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(rootProjectPath)!);
            Directory.CreateDirectory(Path.GetDirectoryName(childProjectPath)!);
            Directory.CreateDirectory(Path.GetDirectoryName(rootSecretsPath)!);
            File.WriteAllText(rootProjectPath,
                "<Project><PropertyGroup><UserSecretsId>root</UserSecretsId></PropertyGroup>"
                + "<ItemGroup><ProjectReference Include=\"../Child/Child.csproj\" /></ItemGroup></Project>");
            File.WriteAllText(childProjectPath,
                "<Project><PropertyGroup><UserSecretsId>child</UserSecretsId></PropertyGroup></Project>");
            File.WriteAllBytes(rootSecretsPath, originalBytes);

            using (TestConfig.ConfigureGeoBlazorLicenseKeysInProjectGraph(rootProjectPath, "temporary-key",
                       id => id == "root" ? rootSecretsPath : childSecretsPath))
            {
                Assert.AreEqual("temporary-key",
                    JsonNode.Parse(File.ReadAllText(rootSecretsPath))!["GeoBlazor"]!["LicenseKey"]!
                        .GetValue<string>());
                Assert.AreEqual("temporary-key",
                    JsonNode.Parse(File.ReadAllText(childSecretsPath))!["GeoBlazor"]!["LicenseKey"]!
                        .GetValue<string>());
            }

            CollectionAssert.AreEqual(originalBytes, File.ReadAllBytes(rootSecretsPath));
            Assert.IsFalse(File.Exists(childSecretsPath));
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void ConfigureGeoBlazorLicenseKeysInProjectGraph_RollsBackPartialSetupFailure()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-license-rollback-{Guid.NewGuid():N}");
        string rootProjectPath = Path.Combine(directoryPath, "Root", "Root.csproj");
        string childProjectPath = Path.Combine(directoryPath, "Child", "Child.csproj");
        string rootSecretsPath = Path.Combine(directoryPath, "secrets", "root.json");
        byte[] originalBytes = "{\r\n  \"Unrelated\": true\r\n}"u8.ToArray();

        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(rootProjectPath)!);
            Directory.CreateDirectory(Path.GetDirectoryName(childProjectPath)!);
            Directory.CreateDirectory(Path.GetDirectoryName(rootSecretsPath)!);
            File.WriteAllText(rootProjectPath,
                "<Project><PropertyGroup><UserSecretsId>root</UserSecretsId></PropertyGroup>"
                + "<ItemGroup><ProjectReference Include=\"../Child/Child.csproj\" /></ItemGroup></Project>");
            File.WriteAllText(childProjectPath,
                "<Project><PropertyGroup><UserSecretsId>child</UserSecretsId></PropertyGroup></Project>");
            File.WriteAllBytes(rootSecretsPath, originalBytes);

            Assert.ThrowsExactly<InvalidOperationException>(() =>
                TestConfig.ConfigureGeoBlazorLicenseKeysInProjectGraph(rootProjectPath, "temporary-key",
                    id => id == "root" ? rootSecretsPath : "invalid-file-name"));

            CollectionAssert.AreEqual(originalBytes, File.ReadAllBytes(rootSecretsPath));
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void SetGeoBlazorLicenseKey_CreatesFileAndPreservesExistingValues()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-license-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "nested", "secrets.json");

        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(filePath)!);
            File.WriteAllText(filePath,
                """
                {
                  "Unrelated": "preserved",
                  "GeoBlazor:LicenseKey": "stale-flat-key",
                  "GeoBlazor": {
                    "Theme": "Dark"
                  }
                }
                """);

            TestConfig.SetGeoBlazorLicenseKey(filePath, "replacement-key");

            JsonObject root = JsonNode.Parse(File.ReadAllText(filePath))!.AsObject();
            Assert.AreEqual("preserved", root["Unrelated"]!.GetValue<string>());
            Assert.IsNull(root["GeoBlazor:LicenseKey"]);
            Assert.AreEqual("Dark", root["GeoBlazor"]!["Theme"]!.GetValue<string>());
            Assert.AreEqual("replacement-key", root["GeoBlazor"]!["LicenseKey"]!.GetValue<string>());
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void SetGeoBlazorLicenseKey_CreatesMissingDirectoryAndFile()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-license-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "nested", "secrets.json");

        try
        {
            TestConfig.SetGeoBlazorLicenseKey(filePath, "test-key");

            JsonObject root = JsonNode.Parse(File.ReadAllText(filePath))!.AsObject();
            Assert.AreEqual("test-key", root["GeoBlazor"]!["LicenseKey"]!.GetValue<string>());
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    [DataRow("not-json")]
    [DataRow("[]")]
    [DataRow("{\"GeoBlazor\":\"not-an-object\"}")]
    public void SetGeoBlazorLicenseKey_RejectsInvalidSecretsWithoutOverwriting(string contents)
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-license-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "secrets.json");

        try
        {
            Directory.CreateDirectory(directoryPath);
            File.WriteAllText(filePath, contents);

            Assert.ThrowsExactly<InvalidOperationException>(() =>
                TestConfig.SetGeoBlazorLicenseKey(filePath, "test-key"));
            Assert.AreEqual(contents, File.ReadAllText(filePath));
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void IsExclusiveLicenseKeyConfigurationTestRun_AcceptsOnlyStandaloneClassFilter()
    {
        Assert.IsTrue(TestConfig.IsExclusiveLicenseKeyConfigurationTestRun(
            ["testhost.exe", "--filter", "FullyQualifiedName~LicenseKeyConfigurationTests"]));
        Assert.IsFalse(TestConfig.IsExclusiveLicenseKeyConfigurationTestRun(
            ["testhost.exe", "--filter", "ClassName=LicenseKeyConfigurationTests|ClassName=ProWidgetTests"]));
        Assert.IsFalse(TestConfig.IsExclusiveLicenseKeyConfigurationTestRun(
            ["testhost.exe", "--filter", "ClassName=LicenseKeyConfigurationTestsExtra"]));
        Assert.IsFalse(TestConfig.IsExclusiveLicenseKeyConfigurationTestRun(
            ["testhost.exe", "LicenseKeyConfigurationTests"]));
    }

    [TestMethod]
    public void ConfigureWebAssemblyClientAppSettings_WritesKeysAndRemovesANewFile()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-client-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "wwwroot", "appsettings.json");

        try
        {
            using (TestConfig.ConfigureWebAssemblyClientAppSettings(filePath, "api-key", "license-key"))
            {
                JsonObject root = JsonNode.Parse(File.ReadAllText(filePath))!.AsObject();
                Assert.AreEqual("api-key", root["ArcGISApiKey"]!.GetValue<string>());
                Assert.AreEqual("license-key", root["GeoBlazor"]!["LicenseKey"]!.GetValue<string>());
                Assert.IsTrue(root.ContainsKey(TestConfig.ClientAppSettingsMarker));
            }

            Assert.IsFalse(File.Exists(filePath), "A file the run created must not outlive the run.");
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void ConfigureWebAssemblyClientAppSettings_MergesIntoAndRestoresAnExistingFile()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-client-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "appsettings.json");
        byte[] originalBytes =
            [0xEF, 0xBB, 0xBF, .."{\r\n  \"ArcGISApiKey\": \"developer\",\r\n  \"Other\": 1\r\n}"u8.ToArray()];

        try
        {
            Directory.CreateDirectory(directoryPath);
            File.WriteAllBytes(filePath, originalBytes);

            using (TestConfig.ConfigureWebAssemblyClientAppSettings(filePath, "api-key", null))
            {
                JsonObject root = JsonNode.Parse(File.ReadAllText(filePath))!.AsObject();
                Assert.AreEqual("api-key", root["ArcGISApiKey"]!.GetValue<string>());
                Assert.AreEqual(1, root["Other"]!.GetValue<int>());
                Assert.IsNull(root["GeoBlazor"], "No license key was configured, so none is written.");
            }

            CollectionAssert.AreEqual(originalBytes, File.ReadAllBytes(filePath));
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void ConfigureWebAssemblyClientAppSettings_DiscardsAFileAKilledRunLeftBehind()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-client-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "appsettings.json");

        try
        {
            Directory.CreateDirectory(directoryPath);
            File.WriteAllText(filePath,
                $"{{ \"{TestConfig.ClientAppSettingsMarker}\": \"x\", \"ArcGISApiKey\": \"old-run\" }}");

            using (TestConfig.ConfigureWebAssemblyClientAppSettings(filePath, "api-key", null))
            {
            }

            Assert.IsFalse(File.Exists(filePath),
                "A leftover harness file is not the developer's original, so it must not be restored.");
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    [DataRow(null)]
    [DataRow("")]
    [DataRow("  ")]
    public void ConfigureWebAssemblyClientAppSettings_RejectsAMissingAPIKeyWithoutWriting(string? apiKey)
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-client-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "appsettings.json");

        try
        {
            Assert.ThrowsExactly<InvalidOperationException>(() =>
                TestConfig.ConfigureWebAssemblyClientAppSettings(filePath, apiKey!, "license-key"));
            Assert.IsFalse(File.Exists(filePath));
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void ConfigureWebAssemblyClientAppSettings_LeavesInvalidJSONUntouched()
    {
        string directoryPath = Path.Combine(Path.GetTempPath(), $"geoblazor-client-{Guid.NewGuid():N}");
        string filePath = Path.Combine(directoryPath, "appsettings.json");

        try
        {
            Directory.CreateDirectory(directoryPath);
            File.WriteAllText(filePath, "not-json");

            Assert.ThrowsExactly<InvalidOperationException>(() =>
                TestConfig.ConfigureWebAssemblyClientAppSettings(filePath, "api-key", null));
            Assert.AreEqual("not-json", File.ReadAllText(filePath));
        }
        finally
        {
            if (Directory.Exists(directoryPath))
            {
                Directory.Delete(directoryPath, true);
            }
        }
    }

    [TestMethod]
    public void WebAssemblyClientAppSettingsPath_IsGitIgnored()
    {
        bool? ignored = TestConfig.IsGitIgnored(TestConfig.WebAssemblyClientAppSettingsPath);

        if (ignored is null)
        {
            Assert.Inconclusive("Git is not available, or this is not a checkout.");
        }

        Assert.IsTrue(ignored.Value, "The harness writes the ArcGIS API key into this file during a run.");

        // The check must also be able to say no, or the assertion above proves nothing.
        Assert.IsFalse(TestConfig.IsGitIgnored(Path.Combine(TestConfig.ProjectFolder, "TestConfig.cs")));
    }

    [TestMethod]
    [DataRow(null, BlazorMode.Server)]
    [DataRow("", BlazorMode.Server)]
    [DataRow("Server", BlazorMode.Server)]
    [DataRow("webassembly", BlazorMode.WebAssembly)]
    [DataRow(" WASM ", BlazorMode.WebAssembly)]
    public void ParseRenderMode_AcceptsTheBrowserLanes(string? value, BlazorMode expected)
    {
        Assert.AreEqual(expected, TestConfig.ParseRenderMode(value));
    }

    [TestMethod]
    [DataRow("Hybrid")]
    [DataRow("WebAsembly")]
    [DataRow("1")]
    public void ParseRenderMode_RejectsAnythingElse(string value)
    {
        Assert.ThrowsExactly<InvalidOperationException>(() => TestConfig.ParseRenderMode(value));
    }

    private sealed class CallbackDisposable(Action callback) : IDisposable
    {
        public void Dispose()
        {
            callback();
        }
    }
}
