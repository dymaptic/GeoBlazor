## Read the service's travel modes

<!-- key: dymaptic.GeoBlazor.Model.TravelMode#class:TravelMode#1 hash: 7f2f3bb4ce576247 -->

```csharp
// ArcGIS: const { defaultTravelMode, supportedTravelModes } = await fetchServiceDescription(url, apiKey).
// GeoBlazor: NetworkService is injected, and returns the same service description record.
const string routeUrl =
    "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World";

ServiceDescription serviceDescription =
    await NetworkService.FetchServiceDescription(routeUrl, apiKey: "YOUR_API_KEY");

Console.WriteLine(
    $"The name of the default travel mode is: {serviceDescription.DefaultTravelMode?.Name}.");

Console.WriteLine(
    $"This service has {serviceDescription.SupportedTravelModes?.Count ?? 0} preset travel modes");
```

## Solve with a preset travel mode

<!-- key: dymaptic.GeoBlazor.Model.TravelMode#class:TravelMode#2 hash: cc8c68eb180c8899 -->

```csharp
const string routeUrl =
    "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World";

ServiceDescription serviceDescription =
    await NetworkService.FetchServiceDescription(routeUrl, apiKey: "YOUR_API_KEY");

// ArcGIS: supportedTravelModes.find(({ name }) => name === "Driving Time").
TravelMode? driveTimeTravelMode =
    serviceDescription.SupportedTravelModes?.FirstOrDefault(mode => mode.Name == "Driving Time");

FeatureSet stopsFeatureSet = new(Features:
[
    new Graphic(new Point(longitude: -117.1956, latitude: 34.0572)),
    new Graphic(new Point(longitude: -117.1296, latitude: 34.0522))
]);

var routeParameters = new RouteParameters
{
    FeatureSetStops = stopsFeatureSet, // route stops
    TravelMode = driveTimeTravelMode
};

// ArcGIS: solve(url, routeParameters). GeoBlazor: RouteService is injected and awaits the same call.
RouteSolveResult result = await RouteService.Solve(routeUrl, routeParameters);
```
