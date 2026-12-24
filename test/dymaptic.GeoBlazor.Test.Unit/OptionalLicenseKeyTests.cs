namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Guards the no-key lane. GeoBlazor V5 logs a registration message when no GeoBlazor key is configured and
///     keeps running, so nothing in the automation lane may turn a missing key into a failure.
/// </summary>
[TestClass]
public sealed class OptionalLicenseKeyTests
{
    [TestMethod]
    public void ContainerComposeFileStartsWithNoLicenseKeyConfigured()
    {
        string composeFile = RepositorySource.ReadScript(AutomationDirectory, "docker-compose-core.yml");

        StringAssert.Contains(composeFile, "GEOBLAZOR_LICENSE_KEY: ${GEOBLAZOR_CORE_LICENSE_KEY:-}",
            "The compose file must default the GeoBlazor key: an unsatisfiable variable stops the run.");

        Assert.IsFalse(composeFile.Contains("GEOBLAZOR_CORE_LICENSE_KEY:?error", StringComparison.Ordinal),
            "The key is optional, so a missing one must not fail compose validation.");
    }

    [TestMethod]
    public void AppSettingsBuilderWritesAnEmptyKeyInsteadOfRequiringOne()
    {
        string builder = RepositorySource.ReadScript(ScriptsDirectory, "BuildAppSettings.cs");

        Assert.IsFalse(builder.Contains("license key is required", StringComparison.OrdinalIgnoreCase),
            "BuildAppSettings must not reject a run with no GeoBlazor key, because CI passes none.");

        StringAssert.Contains(builder, "licenseKey ?? string.Empty");
    }

    [TestMethod]
    public void TestWorkflowPassesNoLicenseKey()
    {
        string workflow = RepositorySource.ReadScript(WorkflowsDirectory, "tests.yml");

        Assert.IsFalse(workflow.Contains("GEOBLAZOR_CORE_LICENSE_KEY", StringComparison.Ordinal),
            "The workflow needs no key: the compose file and the settings builder both default it.");
    }

    private static readonly string AutomationDirectory =
        Path.Combine(RepositorySource.RepositoryRoot, "test", "dymaptic.GeoBlazor.Test.Automation");

    private static readonly string ScriptsDirectory =
        Path.Combine(RepositorySource.RepositoryRoot, "build-tools", "build-scripts");

    private static readonly string WorkflowsDirectory =
        Path.Combine(RepositorySource.RepositoryRoot, ".github", "workflows");
}
