using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Model;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the registration contract of <see cref="DependencyExtension.AddGeoBlazor" />. A service that is
///     never registered - or that is registered but cannot satisfy its own constructor - fails only when a
///     consumer app first injects it, which nothing else in this suite would notice. <c>ServiceAreaService</c>
///     shipped in exactly that state: it was absent from the service collection entirely.
/// </summary>
[TestClass]
public sealed class DependencyExtensionTests
{
    [ClassInitialize]
    public static void BuildProvider(TestContext testContext)
    {
        // AddGeoBlazor registers protobuf contracts against protobuf-net's process-wide RuntimeTypeModel, so
        // one container serves the whole class.
        RegisteredServices = [];
        RegisteredServices.AddSingleton<IJSRuntime>(new FakeJsRuntime());
        RegisteredServices.AddGeoBlazor(CreateConfiguration());
        Provider = RegisteredServices.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });
    }

    [ClassCleanup]
    public static async Task DisposeProvider()
    {
        await Provider.DisposeAsync();
    }

    /// <summary>
    ///     Catches a service whose own dependencies are missing, which throws on first injection rather than at
    ///     startup. The sweep selects by assembly, so it grows by itself as types move into the library.
    /// </summary>
    [TestMethod]
    public async Task EveryRegisteredServiceResolves()
    {
        Type[] geoBlazorServices = RegisteredServices
            .Select(descriptor => descriptor.ServiceType)
            .Distinct()
            .Where(IsGeoBlazorService)
            .ToArray();

        Assert.IsGreaterThanOrEqualTo(MinimumRegisteredServiceCount, geoBlazorServices.Length,
            "Expected AddGeoBlazor to register at least the services declared in its own assembly.");

        List<string> failures = [];
        await using AsyncServiceScope scope = Provider.CreateAsyncScope();

        foreach (Type serviceType in geoBlazorServices)
        {
            try
            {
                if (scope.ServiceProvider.GetService(serviceType) is null)
                {
                    failures.Add($"{serviceType.Name} is not registered.");
                }
            }
            catch (Exception ex)
            {
                failures.Add($"{serviceType.Name} threw {ex.GetType().Name}: {ex.Message}");
            }
        }

        Assert.IsEmpty(failures, string.Join(Environment.NewLine, failures));
    }

    /// <summary>
    ///     <see cref="DependencyExtension.AddGeoBlazor" /> snapshots the ArcGIS keys into a detached
    ///     configuration, so <see cref="AuthenticationManager" /> must see the app's API key, app id, and portal
    ///     url without reaching into the host's live <see cref="IConfiguration" />.
    /// </summary>
    [TestMethod]
    public async Task ArcGisConfigurationReachesTheAuthenticationManager()
    {
        // AbortManager is IAsyncDisposable-only, so the scope holding it has to be disposed asynchronously.
        await using AsyncServiceScope scope = Provider.CreateAsyncScope();

        var authenticationManager = scope.ServiceProvider.GetRequiredService<AuthenticationManager>();

        Assert.AreEqual(TestApiKey, authenticationManager.ApiKey);
        Assert.AreEqual(TestAppId, authenticationManager.AppId);
        Assert.AreEqual(TestPortalUrl, authenticationManager.PortalUrl);
    }

    /// <summary>
    ///     Limits the sweep to services GeoBlazor itself registers. <see cref="MapComponent" /> registrations are
    ///     excluded: Blazor's renderer constructs those and satisfies their <c>[Inject]</c> properties, so they
    ///     are never resolved from the container directly.
    /// </summary>
    private static bool IsGeoBlazorService(Type serviceType)
    {
        return serviceType.Assembly == typeof(DependencyExtension).Assembly
            && !typeof(MapComponent).IsAssignableFrom(serviceType);
    }

    private static IConfiguration CreateConfiguration()
    {
        return new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["ArcGISApiKey"] = TestApiKey,
                ["ArcGISAppId"] = TestAppId,
                ["ArcGISPortalUrl"] = TestPortalUrl
            })
            .Build();
    }

    private const int MinimumRegisteredServiceCount = 8;
    private const string TestApiKey = "test-api-key";
    private const string TestAppId = "test-app-id";
    private const string TestPortalUrl = "https://example.invalid/portal";

    private static ServiceCollection RegisteredServices { get; set; } = null!;
    private static ServiceProvider Provider { get; set; } = null!;
}
