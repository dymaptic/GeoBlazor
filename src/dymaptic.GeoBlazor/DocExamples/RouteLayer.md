## Solve a route between two stops

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#class:RouteLayer#1 hash: 0aa8bfbe67453da2 -->

```razor
@* Routing with the default route service needs an API key, passed through the solve parameters. *@
<MapView @ref="view" Longitude="-116.86" Latitude="33.95" Zoom="9">
    <Map>
        <Basemap>
            @* ArcGIS's "dark-gray-vector" basemap is ArcgisDarkGray in GeoBlazor. *@
            <BasemapStyle Name="BasemapStyleName.ArcgisDarkGray" />
        </Basemap>
        @* Only a solved route layer draws anything. *@
        <RouteLayer @ref="routeLayer" Stops="@_stops" />
    </Map>
</MapView>

@code {
    private MapView? view;
    private RouteLayer? routeLayer;

    // A minimum of two stops is required for routing.
    private readonly Stop[] _stops =
    [
        new Stop(Geometry: new Point(longitude: -117.1825, latitude: 34.054722)),
        new Stop(Geometry: new Point(longitude: -116.545278, latitude: 33.830278))
    ];

    private async Task SolveRouteAsync()
    {
        RouteLayerSolveResult? result = await routeLayer!.Solve(new RouteParameters { ApiKey = "your api key" });

        if (result is null)
        {
            return;
        }

        // Overwrites the stops, barriers, directions and route info with the solved route.
        await routeLayer.Update(result);

        await view!.GoTo(routeLayer.RouteInfo?.Geometry);
    }
}
```

## Solve parameters with an API key

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#parameter:Solve.RequestOptions#1 hash: d1eee9a67f4f18e3 -->

```csharp
// ArcGIS: routeLayer.solve({ apiKey }) passes request options.
// GeoBlazor: the API key lives on RouteParameters, the first argument to Solve.
var layer = new RouteLayer(stops:
[
    new Stop(Geometry: new Point(longitude: -86.9074392, latitude: 21.0847238)), // Cancun Airport
    new Stop(Geometry: new Point(longitude: -88.1331506, latitude: 20.6354437))  // Chichén Itzá
]);

RouteLayerSolveResult? result = await layer.Solve(new RouteParameters { ApiKey = "your api key" });

if (result is not null)
{
    // Use the result to update the layer, then read the solved route's geometry to zoom to it.
    await layer.Update(result);
    Geometry? routeGeometry = (await layer.GetRouteInfo())?.Geometry;
}
```

## Stops with a break

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#property:Stops#1 hash: b604920fb82fd194 -->

```csharp
// A route between Cancun Airport and Playa del Carmen, with a break at Chichén Itzá.
var layer = new RouteLayer(stops:
[
    new Stop(Geometry: new Point(longitude: -86.9074392, latitude: 21.0847238),
        LocationType: StopLocationType.Stop),
    new Stop(Geometry: new Point(longitude: -88.1331506, latitude: 20.6354437),
        LocationType: StopLocationType.Break),
    new Stop(Geometry: new Point(longitude: -87.1067159, latitude: 20.6538687),
        LocationType: StopLocationType.Stop)
]);
```

## Default symbols

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#property:DefaultSymbols#1 hash: 0f18f297f6e4f15a -->

```csharp
// Thick cyan direction lines, no direction points, and no overall route line.
var layer = new RouteLayer
{
    DefaultSymbols = new RouteSymbols
    {
        DirectionLines = new SimpleLineSymbol
        {
            Color = new MapColor(105, 220, 255),
            Width = 7,
            Cap = LineCap.Round,
            Join = Join.Round
        },
        DirectionPoints = new SimpleMarkerSymbol { Size = 0 },
        RouteInfo = new SimpleLineSymbol { Width = 0 }
    }
};
```

## Route service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#property:Url#2 hash: 40fa0ea50870f2bc -->

```razor
@* Solve with a specific route service instead of the portal's default. *@
<RouteLayer Url="https://route-api.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World" />
```

## Route service from the portal's helper services

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#property:Url#1 hash: a438379580870c66 -->

```razor
<MapView Longitude="-116.86" Latitude="33.95" Zoom="9">
    <Map>
        <RouteLayer Url="@_routeServiceUrl" />
    </Map>
</MapView>
<Portal @ref="portal" />

@code {
    private Portal? portal;
    private string? _routeServiceUrl;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || portal is null)
        {
            return;
        }

        // ArcGIS: portal.helperServices.route.url, after portal.load().
        await portal.Load();
        _routeServiceUrl = (await portal.GetHelperServices())?.Route?.Url;
    }
}
```

## Save the solved route to its portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#method:Save#1 hash: 1946d1da7fe768f2 -->

```razor
@* ArcGIS: Layer.fromPortalItem({ portalItem: { id } }). GeoBlazor: the PortalItem is a child. *@
<RouteLayer @ref="routeLayer">
    <PortalItem PortalItemId="3828dfec3a0749a1b1aff9e2fa53157c" />
</RouteLayer>

@code {
    private RouteLayer? routeLayer;

    private async Task UpdateRouteAsync()
    {
        // Replace the stops, then solve and refresh the portal item with the new route.
        await routeLayer!.SetStops(
        [
            new Stop(Geometry: new Point(longitude: -86.9074392, latitude: 21.0847238)), // Cancun Airport
            new Stop(Geometry: new Point(longitude: -88.1331506, latitude: 20.6354437))  // Chichén Itzá
        ]);

        RouteLayerSolveResult? result = await routeLayer.Solve(new RouteParameters { ApiKey = "your api key" });

        if (result is null)
        {
            return;
        }

        await routeLayer.Update(result);

        // Writes the new route back to the same portal item.
        await routeLayer.Save();
    }
}
```

## Save the solved route as a new portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.RouteLayer#parameter:SaveAs.Options#1 hash: 30d31389340c3d98 -->

```csharp
var layer = new RouteLayer(stops:
[
    new Stop(Geometry: new Point(longitude: -86.9074392, latitude: 21.0847238)), // Cancun Airport
    new Stop(Geometry: new Point(longitude: -88.1331506, latitude: 20.6354437))  // Chichén Itzá
]);

RouteLayerSolveResult? result = await layer.Solve(new RouteParameters { ApiKey = "your api key here" });

if (result is null)
{
    return;
}

await layer.Update(result);

// ArcGIS: routeLayer.saveAs({ title }). GeoBlazor: SaveAs takes the new portal item.
PortalItem? saved = await layer.SaveAs(
    new PortalItem { Title = "Route from Cancun Airport to Chichén Itzá" });
```
