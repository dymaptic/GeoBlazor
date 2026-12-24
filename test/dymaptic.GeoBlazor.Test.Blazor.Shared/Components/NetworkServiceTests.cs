using dymaptic.GeoBlazor;
using dymaptic.GeoBlazor.Components.Logic;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Settings;
using Microsoft.AspNetCore.Components;


namespace dymaptic.GeoBlazor.Test.Blazor.Shared.Components;

[TestClass]
[TestCategory(nameof(LogicComponent))]
[TestCategory(nameof(LogicComponent))]
public class NetworkServiceTests : TestRunnerBase
{
    [Inject]
    public required NetworkService NetworkService { get; set; }

    [Inject]
    public required GeoBlazorSettings GeoBlazorSettings { get; set; }

    [TestMethod]
    public async Task TestFetchServiceDescriptionWithDefaultApiKey()
    {
        ServiceDescription description = await NetworkService.FetchServiceDescription(RouteServiceUrl);

        Assert.IsNotNull(description);
        Assert.IsNotNull(description.SupportedTravelModes);
        Assert.IsGreaterThan(0, description.SupportedTravelModes.Count);
    }

    [TestMethod]
    public async Task TestFetchServiceDescriptionWithExplicitApiKey()
    {
        // Test with explicit null apiKey (will use configured key)
        ServiceDescription description = await NetworkService.FetchServiceDescription(RouteServiceUrl,
            GeoBlazorSettings.RegistrationKey);

        Assert.IsNotNull(description);
    }

    private const string RouteServiceUrl =
        "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World";
}