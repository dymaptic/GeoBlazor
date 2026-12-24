using dymaptic.GeoBlazor.Components.Logic;
using dymaptic.GeoBlazor.Components.Operators;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Settings;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Diagnostics;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.JSInterop;
using System.Collections.Immutable;
using System.Reflection;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Xml.Linq;


namespace dymaptic.GeoBlazor.Test.Package;

/// <summary>
///     Smoke tests for the packed dymaptic.GeoBlazor package (decision D8). This project references the library
///     only through the .nupkg, so everything here describes what a NuGet consumer receives, not what the source
///     tree contains.
/// </summary>
[TestClass]
public sealed class PackageSmokeTests
{
    [TestMethod]
    public void AssemblyLoadsAndIsTheOneInThePackage()
    {
        Assembly assembly = typeof(DependencyExtension).Assembly;
        string packaged = Path.Combine(PackageRoot, "lib", "net10.0", "dymaptic.GeoBlazor.dll");

        Assert.AreEqual("dymaptic.GeoBlazor", assembly.GetName().Name);
        Assert.IsTrue(File.Exists(packaged), $"No lib/net10.0 assembly under the package root '{PackageRoot}'.");

        // The test host copies the assembly next to the tests, so compare bytes to prove it came from the package.
        CollectionAssert.AreEqual(File.ReadAllBytes(packaged), File.ReadAllBytes(assembly.Location));
    }

    [TestMethod]
    public async Task AddGeoBlazorRegistersAndResolvesLogicComponentsAndOperators()
    {
        await using ServiceProvider provider = BuildProvider(new ConfigurationBuilder().Build());
        await using AsyncServiceScope scope = provider.CreateAsyncScope();

        // GeometryEngine and ProjectOperator were both Pro-only before the merge.
        Assert.IsNotNull(scope.ServiceProvider.GetRequiredService<GeometryEngine>());
        Assert.IsNotNull(scope.ServiceProvider.GetRequiredService<ProjectOperator>());
        Assert.IsNotNull(scope.ServiceProvider.GetRequiredService<AuthenticationManager>());
        Assert.IsNotNull(scope.ServiceProvider.GetRequiredService<JsModuleManager>());
    }

    [TestMethod]
    public async Task RegistrationWorksWithNoKeyConfigured()
    {
        await using ServiceProvider provider = BuildProvider(new ConfigurationBuilder().Build());
        await using AsyncServiceScope scope = provider.CreateAsyncScope();

        GeoBlazorSettings settings = scope.ServiceProvider.GetRequiredService<GeoBlazorSettings>();
        Assert.IsTrue(string.IsNullOrEmpty(settings.RegistrationKey));
        Assert.IsTrue(string.IsNullOrEmpty(settings.LicenseKey));

        // The registration key is optional (D5): validation reports and returns, it never throws.
        var validator = scope.ServiceProvider.GetRequiredService<IAppValidator>();
        await validator.ValidateLicense();
    }

    [TestMethod]
    [DataRow("css/geoblazor.css")]
    [DataRow("js/geoBlazor.js")]
    [DataRow("js/geometryEngine.js")]
    [DataRow("js/projectOperator.js")]
    public void StaticAssetsShipUnderTheContentPath(string relativePath)
    {
        string file = Path.Combine(PackageRoot, "staticwebassets", relativePath.Replace('/', Path.DirectorySeparatorChar));
        Assert.IsTrue(File.Exists(file), $"The package does not contain staticwebassets/{relativePath}.");

        // The consumer's build maps the file to _content/dymaptic.GeoBlazor/<relativePath> through this
        // manifest, so the entry must exist with the expected base path.
        string manifest = File.ReadAllText(Path.Combine(PackageRoot, "build",
            "Microsoft.AspNetCore.StaticWebAssets.props"));
        string include = $"staticwebassets\\{relativePath.Replace('/', '\\')}'))\"";
        int index = manifest.IndexOf(include, StringComparison.Ordinal);

        Assert.IsGreaterThan(-1, index, $"The static web assets manifest has no entry for {relativePath}.");

        string entry = manifest.Substring(index, 900);
        Assert.Contains("<BasePath>_content/dymaptic.GeoBlazor</BasePath>", entry);
        Assert.Contains($"<RelativePath>{relativePath}</RelativePath>", entry);
    }

    [TestMethod]
    public void ReleasePackageShipsNoSourceMapsAndPointsAtHostedMaps()
    {
        string[] maps = Directory.GetFiles(PackageRoot, "*.map", SearchOption.AllDirectories);
        Assert.IsEmpty(maps, $"The Release package still carries source maps: {string.Join(", ", maps.Take(5))}");

        string jsDirectory = Path.Combine(PackageRoot, "staticwebassets", "js");
        string[] scripts = Directory.GetFiles(jsDirectory, "*.js");
        Assert.IsNotEmpty(scripts, $"No JavaScript files under '{jsDirectory}'.");

        foreach (string script in scripts)
        {
            string lastLine = File.ReadLines(script)
                .LastOrDefault(line => line.Contains("sourceMappingURL", StringComparison.Ordinal)) ?? string.Empty;
            Match match = Regex.Match(lastLine,
                @"^//# sourceMappingURL=https?://[^/\s]+/sourcemaps/(?<version>[^/\s]+)/js/[^/\s]+\.map$");
            Assert.IsTrue(match.Success,
                $"{Path.GetFileName(script)} points at a missing or relative source map: {lastLine}");
            Assert.AreEqual(PackageVersion, match.Groups["version"].Value,
                $"{Path.GetFileName(script)} embeds source map version '{match.Groups["version"].Value}' "
                + $"instead of the package version '{PackageVersion}': {lastLine}");
        }
    }

    [TestMethod]
    public void ReleasePackageOmitsGeneratedChunkStyleSheets()
    {
        string jsDirectory = Path.Combine(PackageRoot, "staticwebassets", "js");
        string[] styleSheets = Directory.GetFiles(jsDirectory, "*.css");

        Assert.IsEmpty(styleSheets,
            $"The Release package still carries generated chunk stylesheets: {string.Join(", ", styleSheets.Take(5))}");
    }

    [TestMethod]
    public void ModuleEndpointsDropIntegrityAndCacheOnlyContentHashedChunks()
    {
        const string modulePath = "_content/dymaptic.GeoBlazor/js/";
        const string contentHash = "gb_[^/]*_[A-Z0-9]{8}";
        const string immutable = "public, max-age=31536000, immutable";

        XDocument manifest = XDocument.Load(Path.Combine(PackageRoot, "build",
            "Microsoft.AspNetCore.StaticWebAssetEndpoints.props"));

        var module = new Regex(@"^_content/dymaptic\.GeoBlazor/js/[^/]*\.js(?:\.br|\.gz)?$");
        var chunk = new Regex($@"^{Regex.Escape(modulePath)}{contentHash}\.js(?:\.br|\.gz)?$");
        var fingerprintedAlias = new Regex(@"^_content/dymaptic\.GeoBlazor/js/[^/]*\.[a-z0-9]{10}\.js(?:\.br|\.gz)?$");

        XElement[] endpoints = [.. manifest.Descendants("StaticWebAssetEndpoint")
            .Where(endpoint => module.IsMatch(endpoint.Attribute("Include")!.Value))];

        Assert.IsNotEmpty(endpoints, $"The package declares no {modulePath} endpoints.");

        // Guard against a vacuous pass: both kinds of endpoint must be present for the rules below to mean
        // anything. The first assertion is the reason this test exists; the second one is the exception.
        string[] routes = [.. endpoints.Select(endpoint => endpoint.Attribute("Include")!.Value)];
        Assert.IsTrue(routes.Any(chunk.IsMatch), $"No content-hashed chunk endpoint matches {contentHash}.");
        Assert.IsTrue(routes.Any(route => !chunk.IsMatch(route) && !fingerprintedAlias.IsMatch(route)),
            "No unhashed entry module endpoint is declared.");

        foreach (XElement endpoint in endpoints)
        {
            string route = endpoint.Attribute("Include")!.Value;
            string[] properties = EndpointPropertyNames(endpoint);

            // Either property turns the endpoint into a ResourceAsset, and ImportMapDefinition copies every
            // ResourceAsset into the <ImportMap /> the consumer renders.
            Assert.DoesNotContain("integrity", properties,
                $"{route} declares an integrity property, which puts it back into the consumer's import map.");
            Assert.DoesNotContain("label", properties,
                $"{route} declares a label property, which puts it back into the consumer's import map.");

            if (chunk.IsMatch(route))
            {
                Assert.AreEqual(immutable, HeaderValue(endpoint, "Cache-Control"),
                    $"{route} is content-hashed and must be served immutable.");
            }
            else if (!fingerprintedAlias.IsMatch(route))
            {
                // An entry module's URL only changes through the ?v= query JsModuleManager appends.
                Assert.AreEqual("no-cache", HeaderValue(endpoint, "Cache-Control"),
                    $"{route} is an unhashed entry module and must keep revalidating.");
            }
        }
    }

    [TestMethod]
    public void ConsumerAnalyzersShipAndLoad()
    {
        string path = Path.Combine(PackageRoot, "analyzers", "dotnet", "cs", "dymaptic.GeoBlazor.Analyzers.dll");
        Assert.IsTrue(File.Exists(path), "The package must carry the consumer analyzers under analyzers/dotnet/cs.");

        var analyzerAssembly = Assembly.LoadFrom(path);
        DiagnosticAnalyzer[] analyzers = analyzerAssembly.GetTypes()
            .Where(t => t is { IsAbstract: false } && t.IsSubclassOf(typeof(DiagnosticAnalyzer)))
            .Select(t => (DiagnosticAnalyzer)Activator.CreateInstance(t)!)
            .ToArray();

        Assert.IsNotEmpty(analyzers, "The analyzer assembly declares no DiagnosticAnalyzer.");
        Assert.IsTrue(analyzers.Any(a => a.SupportedDiagnostics.Length > 0), "No analyzer declares a diagnostic.");

        // Running them over a trivial consumer compilation proves they initialize under a current Roslyn.
        CSharpCompilation compilation = CSharpCompilation.Create("Consumer",
            [CSharpSyntaxTree.ParseText("public class Consumer { }")],
            [MetadataReference.CreateFromFile(typeof(object).Assembly.Location)],
            new CSharpCompilationOptions(OutputKind.DynamicallyLinkedLibrary));
        ImmutableArray<Diagnostic> diagnostics = compilation
            .WithAnalyzers([.. analyzers])
            .GetAnalyzerDiagnosticsAsync().GetAwaiter().GetResult();

        Assert.IsFalse(diagnostics.Any(d => d.Id == "AD0001"), "An analyzer threw while running.");
    }

    [TestMethod]
    public void NuspecDeclaresOnlyThirdPartyDependencies()
    {
        XDocument nuspec = LoadNuspec();
        XNamespace ns = nuspec.Root!.Name.Namespace;

        Assert.AreEqual("dymaptic.GeoBlazor", nuspec.Root.Element(ns + "metadata")!.Element(ns + "id")!.Value);

        string[] dependencies = nuspec.Descendants(ns + "dependency")
            .Select(d => d.Attribute("id")!.Value)
            .ToArray();

        Assert.IsNotEmpty(dependencies, "The package declares no dependencies; its runtime packages went missing.");

        // dymaptic.* here would be a ProjectReference that dotnet pack converted into a package dependency: the
        // analyzers, source generators, and ESBuild project are bundled or build-time only (IsPackable=false).
        // DefaultDocumentation is a build tool that must carry PrivateAssets="all".
        string[] forbidden = dependencies
            .Where(id => id.StartsWith("dymaptic.", StringComparison.OrdinalIgnoreCase)
                || id.Contains("Licensing", StringComparison.OrdinalIgnoreCase)
                || id.Contains("DefaultDocumentation", StringComparison.OrdinalIgnoreCase)
                || id.Contains("Analyzers", StringComparison.OrdinalIgnoreCase)
                || id.Contains("SourceGenerator", StringComparison.OrdinalIgnoreCase))
            .ToArray();

        Assert.IsEmpty(forbidden, $"Phantom or private dependencies leaked into the nuspec: {string.Join(", ", forbidden)}");
    }

    [TestMethod]
    public void AnalyzersShipOnceAndTheInternalOnesDoNot()
    {
        string[] analyzerFiles = Directory.GetFiles(Path.Combine(PackageRoot, "analyzers"), "*", SearchOption.AllDirectories)
            .Select(f => Path.GetRelativePath(PackageRoot, f).Replace('\\', '/'))
            .ToArray();

        // One consumer analyzer set, packed once. The Internal analyzers enforce GeoBlazor-developer conventions,
        // and the source generator runs only while building this repository.
        CollectionAssert.AreEqual(new[] { "analyzers/dotnet/cs/dymaptic.GeoBlazor.Analyzers.dll" }, analyzerFiles);
    }

    [TestMethod]
    public void PackageHoldsOneAssemblyAndNoProBrandedFiles()
    {
        string[] files = Directory.GetFiles(PackageRoot, "*", SearchOption.AllDirectories)
            .Select(f => Path.GetRelativePath(PackageRoot, f).Replace('\\', '/'))
            .ToArray();

        CollectionAssert.AreEqual(new[] { "lib/net10.0/dymaptic.GeoBlazor.dll" },
            files.Where(f => f.StartsWith("lib/", StringComparison.Ordinal) && f.EndsWith(".dll", StringComparison.Ordinal))
                .ToArray(),
            "The package must carry exactly one assembly.");

        string[] proBranded = files
            .Where(f => Regex.IsMatch(f, @"GeoBlazor[-.]Pro\b|^pro[_/]|/pro[_.]", RegexOptions.IgnoreCase))
            .ToArray();

        Assert.IsEmpty(proBranded, $"Pro-branded files are still packed: {string.Join(", ", proBranded)}");
    }

    [TestMethod]
    public void PackageCarriesItsMetadataFiles()
    {
        XDocument nuspec = LoadNuspec();
        XNamespace ns = nuspec.Root!.Name.Namespace;
        XElement metadata = nuspec.Root.Element(ns + "metadata")!;

        Assert.AreEqual("MIT", metadata.Element(ns + "license")!.Value);
        Assert.AreEqual("https://github.com/dymaptic/GeoBlazor", metadata.Element(ns + "repository")!.Attribute("url")!.Value);

        // The nuspec names these files, so a missing file would fail NuGet.org's validation after the publish.
        Assert.IsTrue(File.Exists(Path.Combine(PackageRoot, metadata.Element(ns + "icon")!.Value)), "The icon is missing.");
        Assert.IsTrue(File.Exists(Path.Combine(PackageRoot, metadata.Element(ns + "readme")!.Value)), "The readme is missing.");
    }

    // TODO(D8): "a map renders" needs a browser. Add it as an opt-in test (a category excluded from the default
    // run, gated on an environment variable) once a Playwright-based host is allowed in this project.

    private static string[] EndpointPropertyNames(XElement endpoint)
    {
        var raw = (string?)endpoint.Element("EndpointProperties") ?? "[]";
        using JsonDocument document = JsonDocument.Parse(raw);

        return [.. document.RootElement.EnumerateArray().Select(property => property.GetProperty("Name").GetString()
            ?? "")];
    }

    private static string HeaderValue(XElement endpoint, string name)
    {
        var raw = (string?)endpoint.Element("ResponseHeaders") ?? "[]";
        using JsonDocument document = JsonDocument.Parse(raw);

        foreach (JsonElement header in document.RootElement.EnumerateArray())
        {
            if (header.GetProperty("Name").GetString() == name)
            {
                return header.GetProperty("Value").GetString() ?? "";
            }
        }

        return "";
    }

    private static ServiceProvider BuildProvider(IConfiguration configuration)
    {
        ServiceCollection services = [];
        services.AddSingleton<IJSRuntime>(new StubJsRuntime());
        services.AddGeoBlazor(configuration);

        return services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });
    }

    private static XDocument LoadNuspec()
    {
        string nuspec = Directory.GetFiles(PackageRoot, "*.nuspec").Single();

        return XDocument.Load(nuspec);
    }

    /// <summary>
    ///     The extracted package folder, injected by the csproj from the restore location.
    /// </summary>
    internal static string PackageRoot { get; } = Path.GetFullPath(Assembly.GetExecutingAssembly()
        .GetCustomAttributes<AssemblyMetadataAttribute>()
        .Single(a => a.Key == "GeoBlazorPackageRoot").Value!);

    /// <summary>
    ///     The packed version injected by the csproj from GeoBlazorVersion.
    /// </summary>
    internal static string PackageVersion { get; } = Assembly.GetExecutingAssembly()
        .GetCustomAttributes<AssemblyMetadataAttribute>()
        .Single(a => a.Key == "GeoBlazorPackageVersion").Value!;
}