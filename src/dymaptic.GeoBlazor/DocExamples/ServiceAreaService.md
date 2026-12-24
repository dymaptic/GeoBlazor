## Solve a service area around a click

<!-- key: dymaptic.GeoBlazor.Components.Logic.ServiceAreaService#method:Solve#1 hash: 670414b92ee66ac1 -->

```razor
<MapView @ref="view" Longitude="-116.53818" Latitude="33.82586" Zoom="11" OnViewClick="OnClick">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisLightGray" />
        </Basemap>
    </Map>
</MapView>

@code {
    private const string ServiceAreaUrl =
        "https://route-api.arcgis.com/arcgis/rest/services/World/ServiceAreas/NAServer/ServiceArea_World/solveServiceArea";

    private MapView? view;

    private async Task OnClick(ClickEvent clickEvent)
    {
        // ArcGIS clears the view's graphics, marks the clicked point, then solves around it.
        await view!.AddToGraphics(new Graphic(geometry: clickEvent.MapPoint,
            symbol: new SimpleMarkerSymbol(color: "white", size: 8)));

        ServiceAreaSolveResult? result = await serviceAreaService.Solve(ServiceAreaUrl,
            apiKey: "YOUR_API_KEY",
            facilities: new FeatureSet(Features: [new Graphic(geometry: clickEvent.MapPoint)]));
    }
}
```
