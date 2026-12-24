## Stops from a collection of stops

<!-- key: dymaptic.GeoBlazor.Model.RouteParameters#property:Stops#2 hash: 06f0cc80ebc2ae50 -->

```csharp
// ArcGIS: stops: new Collection([new Stop(…)]). GeoBlazor's RouteLayer takes the same stops one at a time.
await routeLayer.AddToStops(
    new Stop
    {
        Name = "Redlands",
        Geometry = new Point(x: -117.1825, y: 34.054722)
    },
    new Stop
    {
        Name = "Palm Springs",
        Geometry = new Point(x: -116.545278, y: 33.830278)
    });

// Solving the layer's route uses the stops it now holds.
RouteLayerSolveResult? result = await routeLayer.Solve();
```

## Stops from a feature set, with an API key

<!-- key: dymaptic.GeoBlazor.Model.RouteParameters#property:ApiKey#1 hash: 1375ff52d0ecab50 -->

```csharp
// ArcGIS: new RouteParameters({ apiKey, stops }). GeoBlazor takes the API key on the parameters and the stops
// as a FeatureSet, then solves through the route service.
FeatureSet stops = new(
    Features:
    [
        new Graphic(new Point(x: -117.1949676, y: 34.0571844)),
        new Graphic(new Point(x: -117.0619917, y: 34.0010284))
    ]);

RouteParameters routeParameters = new()
{
    ApiKey = "YOUR_API_KEY",
    FeatureSetStops = stops
};

RouteSolveResult result = await routeService.Solve(
    "https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World",
    routeParameters);

Graphic? route = result.RouteResults?.FirstOrDefault()?.Route;

if (route?.Geometry is not null)
{
    await view.Graphics!.Add(new Graphic
    {
        Attributes = route.Attributes,
        Geometry = route.Geometry,
        Symbol = new SimpleLineSymbol { Color = new MapColor("green"), Width = new Dimension(8) }
    });
}
```

## Route with a travel mode from the service description

<!-- key: dymaptic.GeoBlazor.Model.RouteParameters#property:TravelMode#1 hash: 25e5c5792b8b4f2d -->

```csharp
// ArcGIS: finds the "Walking Time" travel mode in networkService.fetchServiceDescription and passes it to
// route.solve. GeoBlazor's DirectionsViewModel asks the service for its preset travel modes, so the same mode is
// picked from that list.
DirectionsViewModel directions = new()
{
    ApiKey = apiKey,
    RouteParameters = new RouteParameters
    {
        ApiKey = apiKey,
        FeatureSetStops = new FeatureSet(Features: view.Graphics?.ToArray()),
        ReturnDirections = true
    }
};

IReadOnlyList<TravelMode>? travelModes = await directions.GetTravelModes();
TravelMode? walkingTime = travelModes?.FirstOrDefault(mode => mode.Name == "Walking Time");

if (walkingTime is not null)
{
    await directions.SetSelectedTravelMode(walkingTime);
}
```

## Stops from a feature set

<!-- key: dymaptic.GeoBlazor.Model.RouteParameters#property:Stops#1 hash: 84cae28472030f67 -->

```csharp
// ArcGIS: new RouteParameters({ stops: new FeatureSet(…) }). GeoBlazor takes the same FeatureSet as
// FeatureSetStops, with each stop's name kept in the graphic's attributes.
FeatureSet stops = new(
    Features:
    [
        new Graphic(new Point(x: -117.1825, y: 34.054722),
            attributes: new AttributesDictionary(new Dictionary<string, object?> { ["Name"] = "Redlands" })),
        new Graphic(new Point(x: -116.545278, y: 33.830278),
            attributes: new AttributesDictionary(new Dictionary<string, object?> { ["Name"] = "Palm Springs" }))
    ]);

RouteParameters routeParameters = new() { FeatureSetStops = stops };
```
