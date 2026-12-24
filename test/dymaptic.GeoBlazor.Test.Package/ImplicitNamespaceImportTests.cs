using System.Diagnostics;
using System.Xml.Linq;

namespace dymaptic.GeoBlazor.Test.Package;

/// <summary>
///     Compiles references without any GeoBlazor using directives, proving what the package's global imports cover,
///     checks that the packaged targets file imports every namespace the packaged assembly exposes except the two
///     collision-prone ones, and builds package consumers to prove the opt-outs and collision fixes work the way the
///     migration guide says they do.
/// </summary>
[TestClass]
public sealed class ImplicitNamespaceImportTests
{
    /// <summary>
    ///     The three tests that follow pin the namespaces a consumer has to reach. This one pins the rule behind
    ///     them: a namespace that ships in the assembly but not in the targets file stays invisible to a consumer
    ///     until someone notices by hand, which is how <c>Attributes</c>, <c>Components.Operators</c>, and
    ///     <c>Serialization</c> went missing. <c>Enums</c> and <c>Model</c> are the deliberate exceptions because
    ///     their broad type sets collide with common framework names.
    /// </summary>
    [TestMethod]
    public void EveryExposedNamespaceExceptCollisionProneNamespacesIsGloballyImported()
    {
        string[] imported = PackagedImports();
        HashSet<string> importedSet = imported.ToHashSet(StringComparer.Ordinal);
        Type[] exposedTypes = typeof(RequiredPropertyAttribute).Assembly.GetExportedTypes();
        string[] exposed = exposedTypes
            .Select(type => type.Namespace)
            .OfType<string>()
            .Where(ns => ns.StartsWith("dymaptic.GeoBlazor", StringComparison.Ordinal))
            .Distinct(StringComparer.Ordinal)
            .ToArray();

        List<string> missing = exposed
            .Except(collisionProneNamespaces, StringComparer.Ordinal)
            .Where(ns => !importedSet.Contains(ns))
            .OrderBy(ns => ns, StringComparer.Ordinal)
            .ToList();

        Assert.IsEmpty(missing,
            $"The package exposes namespaces its targets file does not import globally: {string.Join(", ", missing)}.");
        CollectionAssert.IsSubsetOf(collisionProneNamespaces, exposed,
            "A namespace named as collision-prone is no longer exposed by the packaged assembly; update the list.");

        foreach (string namespaceName in collisionProneNamespaces)
        {
            CollectionAssert.DoesNotContain(imported, namespaceName,
                $"{namespaceName} is imported globally again, which reintroduces its framework-name collisions.");
        }

        foreach ((string namespaceName, string typeName) in collisionProneTypes)
        {
            Assert.IsNotNull(exposedTypes.FirstOrDefault(type => type.Namespace == namespaceName
                    && type.Name == typeName),
                $"The packaged assembly no longer exposes {namespaceName}.{typeName}, so the collision fixture "
                + "would pass without proving anything.");
        }
    }

    [TestMethod]
    public void AttributesAreGloballyImported()
    {
        Assert.AreEqual("dymaptic.GeoBlazor.Attributes.RequiredPropertyAttribute",
            typeof(RequiredPropertyAttribute).FullName);
    }

    [TestMethod]
    public void OperatorsAreGloballyImported()
    {
        Assert.AreEqual("dymaptic.GeoBlazor.Components.Operators.AffineTransformOperator",
            typeof(AffineTransformOperator).FullName);
    }

    [TestMethod]
    public void SerializationIsGloballyImported()
    {
        Assert.AreEqual("dymaptic.GeoBlazor.Serialization.CSharpToJSFunctionConverter",
            typeof(CSharpToJSFunctionConverter).FullName);
    }

    /// <summary>
    ///     The namespaces left out of the global imports hold types that collide with framework names. The consumer
    ///     declares matching types in another namespace and imports that namespace; each unqualified name is
    ///     ambiguous under a global import of <c>Enums</c> or <c>Model</c> and resolves cleanly without one.
    /// </summary>
    [TestMethod]
    public async Task CollisionProneNamespacesDoNotBreakConsumerTypes()
    {
        ConsumerBuild build = await BuildConsumerProject("collision-types", string.Empty, new()
        {
            [CollisionFile] = CollisionFixture,
        });

        build.AssertSucceeded("collision-types");
    }

    /// <summary>
    ///     The control for the documented target removal and the <c>GeoBlazorImplicitUsings</c> switch below: both
    ///     assert that an import is absent, so both would pass against a package that never added it. Comparing the
    ///     consumer's imports against the packaged targets file also proves the consumer built against the package
    ///     under test rather than a copy of the same version that a NuGet cache already held.
    /// </summary>
    [TestMethod]
    public async Task ConsumerBuildGetsEveryImportThePackageDeclares()
    {
        string[] declared = PackagedImports();

        CollectionAssert.Contains(declared, "dymaptic.GeoBlazor.Functions",
            "The package no longer advertises dymaptic.GeoBlazor.Functions, so the documented removal test "
            + "proves nothing.");

        string[] globalUsings = await BuildConsumer("control", string.Empty);
        string[] missing = declared
            .Except(globalUsings.Select(ImportedNamespace), StringComparer.Ordinal)
            .OrderBy(ns => ns, StringComparer.Ordinal)
            .ToArray();

        Assert.IsEmpty(missing,
            $"The consumer build imported nothing for: {string.Join(", ", missing)}. The package under test is "
            + "either not the one being built against, or its targets file no longer reaches the consumer.");
    }

    /// <summary>
    ///     The removal snippet in <c>docs/V5-Migration-Guide.md</c> must work as documented, because a reader who
    ///     copies it and still gets the import has no way to tell that the guide was wrong.
    /// </summary>
    [TestMethod]
    public async Task DocumentedTargetRemovalDropsTheGlobalImport()
    {
        string[] globalUsings = await BuildConsumer("documented-removal", DocumentedRemoval);

        CollectionAssert.DoesNotContain(globalUsings, FunctionsImport,
            "The target-scoped <Using Remove> in the migration guide no longer drops the import.");
    }

    /// <summary>
    ///     The migration guide warns that a top-level <c>&lt;Using Remove&gt;</c> runs before the package adds the
    ///     item. If MSBuild ever reorders that, the guide's advice becomes wrong, and this test says so rather than
    ///     leaving a reader to discover it.
    /// </summary>
    [TestMethod]
    public async Task TopLevelUsingRemovalLeavesTheGlobalImportInPlace()
    {
        string[] globalUsings = await BuildConsumer("top-level-removal", TopLevelRemoval);

        CollectionAssert.Contains(globalUsings, FunctionsImport,
            "A top-level <Using Remove> now removes the import, so the guide's target form is misleading.");
    }

    /// <summary>
    ///     The guide offers a project-level switch for consumers whose own types collide with a GeoBlazor namespace,
    ///     and says the switch needs no target. That is the difference from the single-namespace removal above: the
    ///     package tests the property after it has read the project file, so the setting is already in place when the
    ///     import would be added.
    /// </summary>
    [TestMethod]
    public async Task DocumentedImplicitUsingsOptOutRemovesEveryGeoBlazorImport()
    {
        string[] globalUsings = await BuildConsumer("documented-opt-out", DocumentedImplicitUsingsOptOut);

        Assert.IsFalse(globalUsings.Any(line => line.Contains("dymaptic.GeoBlazor", StringComparison.Ordinal)),
            "Setting GeoBlazorImplicitUsings to false left GeoBlazor imports in the consumer's global usings.");
    }

    /// <summary>
    ///     The migration guide says C# written in a component's <c>@code</c> block is ordinary C# in the same
    ///     compilation, so the package's global imports cover it. A GeoBlazor type named without a namespace is the
    ///     cheapest proof: the consumer writes no <c>using</c> of its own, so nothing else could resolve it.
    /// </summary>
    [TestMethod]
    public async Task GlobalImportsReachRazorCodeBlocks()
    {
        ConsumerBuild build = await BuildConsumerProject("razor-code-block", string.Empty, new()
        {
            [ComponentFile] = CodeBlockFixture,
        });

        // The tag test below builds the same package, so a clean build here and RZ10012 there is the asymmetry the
        // guide describes rather than an accident of one fixture.
        build.AssertSucceeded("razor-code-block");
    }

    /// <summary>
    ///     The guide's claim as a test: Razor component tags do not use C# global imports. Without an <c>@using</c>
    ///     in <c>_Imports.razor</c> the GeoBlazor tag stays unresolved, and the SDK says why with RZ10012 instead of
    ///     leaving a reader to guess. RZ10012 is a warning rather than an error, so the build still succeeds and the
    ///     assertion has to read the log.
    /// </summary>
    [TestMethod]
    public async Task ComponentTagWithNoImportsEntryReportsRz10012()
    {
        ConsumerBuild build = await BuildConsumerProject("razor-tag-no-import", string.Empty, new()
        {
            [ComponentFile] = ComponentTagFixture,
        });

        build.AssertReportsDiagnostic("RZ10012", "FeatureLayer", "razor-tag-no-import");
    }

    /// <summary>
    ///     The other half of the same claim: the import in <c>_Imports.razor</c> resolves the tag. This builds the
    ///     same component file as the test above, so the import is the only difference between a warning and a clean
    ///     build.
    /// </summary>
    [TestMethod]
    public async Task ImportsEntryResolvesTheComponentTag()
    {
        ConsumerBuild build = await BuildConsumerProject("razor-tag-with-import", string.Empty, new()
        {
            [ComponentFile] = ComponentTagFixture,
            [ImportsFile] = LayersImport,
        });

        build.AssertSucceeded("razor-tag-with-import");
        Assert.DoesNotContain("RZ10012", build.Log,
            "The consumer build reports an unresolved component tag even with the migration guide's @using in "
            + "_Imports.razor.");
    }

    /// <summary>
    ///     Builds a consumer and returns the global usings the SDK wrote, in the form
    ///     <c>global using &lt;namespace&gt;;</c>, failing the test if the build did not succeed.
    /// </summary>
    private static async Task<string[]> BuildConsumer(string scenario, string extraProjectXML)
    {
        ConsumerBuild build = await BuildConsumerProject(scenario, extraProjectXML);

        build.AssertSucceeded(scenario);
        Assert.IsNotEmpty(build.GlobalUsings,
            $"The consumer build for scenario '{scenario}' wrote no global usings file.");

        return build.GlobalUsings;
    }

    /// <summary>
    ///     The one way a consumer is built, against the packed package. <paramref name="extraProjectXML" /> is
    ///     inserted after the property group, which is where a consumer puts a removal item or target.
    ///     <paramref name="sourceFiles" /> are extra files to write beside <c>Consumer.cs</c>, keyed by relative path,
    ///     which is how a Razor fixture and its <c>_Imports.razor</c> are supplied. Nothing is asserted here, because
    ///     a test that checks a diagnostic reads the log instead of the exit code.
    /// </summary>
    private static async Task<ConsumerBuild> BuildConsumerProject(string scenario, string extraProjectXML,
        Dictionary<string, string>? sourceFiles = null)
    {
        var package = new DirectoryInfo(PackageSmokeTests.PackageRoot.TrimEnd(Path.DirectorySeparatorChar));
        string packagesRoot = package.Parent!.Parent!.FullName;
        string projectDirectory = Path.Combine(Path.GetTempPath(), "geoblazor-using-tests",
            $"{scenario}-{Guid.NewGuid():N}");
        string projectFile = Path.Combine(projectDirectory, "Consumer.csproj");
        using var timeout = new CancellationTokenSource(TimeSpan.FromMinutes(5));

        Directory.CreateDirectory(projectDirectory);

        try
        {
            // The version folder keeps its own .nupkg, so a folder feed there holds the exact package under test.
            // Restoring into the test project's own packages folder stops NuGet from preferring a copy of the same
            // version that a machine-wide cache already carries, which would silently test the wrong package.
            File.WriteAllText(Path.Combine(projectDirectory, "nuget.config"), $"""
                <?xml version="1.0" encoding="utf-8"?>
                <configuration>
                  <packageSources>
                    <clear />
                    <add key="packaged" value="{package.FullName}" />
                    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
                  </packageSources>
                </configuration>
                """);

            File.WriteAllText(projectFile, $"""
                <Project Sdk="Microsoft.NET.Sdk.Razor">
                  <PropertyGroup>
                    <TargetFramework>net10.0</TargetFramework>
                    <ImplicitUsings>enable</ImplicitUsings>
                    <RestorePackagesPath>{packagesRoot}</RestorePackagesPath>
                  </PropertyGroup>
                  {extraProjectXML}
                  <ItemGroup>
                    <PackageReference Include="dymaptic.GeoBlazor" Version="{package.Name}" />
                  </ItemGroup>
                </Project>
                """);
            // The Razor SDK puts a component in the namespace named after the project, so a consumer class named
            // Consumer would collide with that namespace (CS0101) as soon as a fixture adds a .razor file.
            File.WriteAllText(Path.Combine(projectDirectory, "Consumer.cs"), "public class ConsumerMarker { }");

            foreach ((string path, string content) in sourceFiles ?? [])
            {
                File.WriteAllText(Path.Combine(projectDirectory, path), content);
            }

            var startInfo = new ProcessStartInfo("dotnet")
            {
                WorkingDirectory = projectDirectory,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false,
            };

            // The test host inherits the SDK and NuGet settings of the build that started it. Clear the ones that would
            // point the consumer's restore and SDK resolution back at this repository.
            startInfo.Environment.Remove("MSBuildSDKsPath");
            startInfo.Environment.Remove("MSBuildExtensionsPath");
            startInfo.Environment.Remove("MSBUILD_EXE_PATH");
            startInfo.Environment.Remove("NUGET_PACKAGES");
            startInfo.Environment["MSBUILDDISABLENODEREUSE"] = "1";
            startInfo.ArgumentList.Add("build");
            startInfo.ArgumentList.Add(projectFile);
            startInfo.ArgumentList.Add("-nologo");
            startInfo.ArgumentList.Add("-v");
            startInfo.ArgumentList.Add("quiet");

            using Process process = Process.Start(startInfo)!;

            // Read both streams before waiting: a restore failure can fill the error pipe while the test waits on
            // output, which would deadlock a synchronous read.
            Task<string> standardOutput = process.StandardOutput.ReadToEndAsync(timeout.Token);
            Task<string> standardError = process.StandardError.ReadToEndAsync(timeout.Token);

            try
            {
                await process.WaitForExitAsync(timeout.Token);
            }
            catch (OperationCanceledException)
            {
                process.Kill(true);
                Assert.Fail($"The consumer build for scenario '{scenario}' did not finish in five minutes.");
            }

            return new ConsumerBuild(process.ExitCode, await standardOutput, await standardError,
                ReadGlobalUsings(projectDirectory));
        }
        finally
        {
            TryDelete(projectDirectory);
        }
    }

    /// <summary>
    ///     A failed build can still write the file and a scenario that never reaches that target writes none, so the
    ///     result carries an empty array rather than this method throwing on a missing file.
    /// </summary>
    private static string[] ReadGlobalUsings(string projectDirectory)
    {
        string[] usingsFiles = Directory.GetFiles(projectDirectory, "*.GlobalUsings.g.cs",
            SearchOption.AllDirectories);

        if (usingsFiles.Length != 1)
        {
            return [];
        }

        return File.ReadAllLines(usingsFiles[0])
            .Select(line => line.Trim())
            .Where(line => line.StartsWith("global using", StringComparison.Ordinal))
            .ToArray();
    }

    private static string[] PackagedImports()
    {
        string targets = Path.Combine(PackageSmokeTests.PackageRoot, "build", "dymaptic.GeoBlazor.targets");

        Assert.IsTrue(File.Exists(targets), $"No packaged targets file at '{targets}'.");

        return XDocument.Load(targets)
            .Descendants("Using")
            .Select(element => element.Attribute("Include")?.Value)
            .OfType<string>()
            .ToArray();
    }

    private static string ImportedNamespace(string declaration)
    {
        return declaration["global using ".Length..].TrimEnd(';').Trim();
    }

    private static void TryDelete(string directory)
    {
        try
        {
            Directory.Delete(directory, true);
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
        {
            // A build server the child process started can hold a handle for a moment. Leaving a temp folder behind is
            // cheaper than failing the test for it.
        }
    }

    private static readonly string[] collisionProneNamespaces =
        ["dymaptic.GeoBlazor.Enums", "dymaptic.GeoBlazor.Model"];

    private static readonly (string Namespace, string TypeName)[] collisionProneTypes =
    [
        ("dymaptic.GeoBlazor.Enums", "Style"),
        ("dymaptic.GeoBlazor.Enums", "RenderMode"),
        ("dymaptic.GeoBlazor.Model", "FieldInfo"),
        ("dymaptic.GeoBlazor.Model", "Message")
    ];

    private const string FunctionsImport = "global using dymaptic.GeoBlazor.Functions;";

    /// <summary>
    ///     The snippet in <c>docs/V5-Migration-Guide.md</c>, kept in step with the guide: the test is worthless if it
    ///     verifies a form the guide does not show.
    /// </summary>
    private const string DocumentedRemoval = """
        <Target Name="RemoveGeoBlazorUsing" BeforeTargets="GenerateGlobalUsings">
          <ItemGroup>
            <Using Remove="dymaptic.GeoBlazor.Functions" />
          </ItemGroup>
        </Target>
        """;

    /// <summary>
    ///     The form the guide warns against, which runs before the package's targets file adds the item.
    /// </summary>
    private const string TopLevelRemoval = """
        <ItemGroup>
          <Using Remove="dymaptic.GeoBlazor.Functions" />
        </ItemGroup>
        """;

    /// <summary>
    ///     Names a GeoBlazor type without a namespace. <c>FeatureLayer</c> lives in
    ///     <c>dymaptic.GeoBlazor.Components.Layers</c>, which the package imports globally and the consumer never
    ///     writes out.
    /// </summary>
    private const string CodeBlockFixture = """
        @code {
            private Type LayerType { get; } = typeof(FeatureLayer);
        }
        """;

    /// <summary>
    ///     The tag both tag tests build, so the <c>_Imports.razor</c> entry is the only difference between them.
    /// </summary>
    private const string ComponentTagFixture = """
        <FeatureLayer />
        """;

    /// <summary>
    ///     The directive the migration guide tells a migrated consumer to keep in <c>_Imports.razor</c>.
    /// </summary>
    private const string LayersImport = "@using dymaptic.GeoBlazor.Components.Layers";

    /// <summary>
    ///     Declares types with the same simple names as the colliding GeoBlazor and framework types, so a global
    ///     import of <c>Enums</c> or <c>Model</c> makes each reference ambiguous.
    /// </summary>
    private const string CollisionFixture = """
        using System.Reflection;
        using ConsumerCollisions;

        namespace ConsumerTypes
        {
            public class CollisionProbe
            {
                public Style GetStyle() => Style.Standard;

                public RenderMode GetRenderMode() => RenderMode.Auto;

                public FieldInfo? GetFieldInfo() => null;

                public Message GetMessage() => new();
            }
        }

        namespace ConsumerCollisions
        {
            public enum Style
            {
                Standard,
            }

            public enum RenderMode
            {
                Auto,
            }

            public class Message
            {
            }
        }
        """;

    private const string CollisionFile = "CollisionFixture.cs";
    private const string ComponentFile = "Consumer.razor";
    private const string ImportsFile = "_Imports.razor";

    /// <summary>
    ///     The project-level switch the guide describes as needing no target.
    /// </summary>
    private const string DocumentedImplicitUsingsOptOut = """
        <PropertyGroup>
          <GeoBlazorImplicitUsings>false</GeoBlazorImplicitUsings>
        </PropertyGroup>
        """;

    /// <summary>
    ///     What one consumer build produced. <see cref="GlobalUsings" /> holds the SDK's declarations in the form
    ///     <c>global using &lt;namespace&gt;;</c>, and is empty when the build wrote no such file.
    /// </summary>
    private sealed record ConsumerBuild(int ExitCode, string StandardOutput, string StandardError,
        string[] GlobalUsings)
    {
        public string Log => $"{StandardOutput}{Environment.NewLine}{StandardError}";

        public void AssertSucceeded(string scenario)
        {
            Assert.AreEqual(0, ExitCode, $"The consumer build for scenario '{scenario}' failed.\n{Log}");
        }

        /// <summary>
        ///     Asserts on the one log line that carries the diagnostic for <paramref name="subject" />, so a failure
        ///     names the missing diagnostic rather than an unrelated build error.
        /// </summary>
        public void AssertReportsDiagnostic(string diagnosticId, string subject, string scenario)
        {
            string? reported = Log
                .Split('\n')
                .Select(line => line.Trim())
                .FirstOrDefault(line => line.Contains(diagnosticId, StringComparison.Ordinal)
                    && line.Contains(subject, StringComparison.Ordinal));

            Assert.IsNotNull(reported,
                $"The consumer build for scenario '{scenario}' reported no {diagnosticId} for {subject}. "
                + $"The build log was:\n{Log}");
        }
    }
}