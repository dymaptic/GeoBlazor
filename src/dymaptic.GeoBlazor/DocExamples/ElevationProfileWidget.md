## Read the elevation profile results

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ElevationProfileWidget#property:Analysis#1 hash: 6d5fd86c1f428eb3 -->

```csharp
// ArcGIS takes the analysis the widget created and watches analysisView.results with reactiveUtils.
// GeoBlazor exposes the analysis on the widget, so the results are read when they are needed.
ElevationProfileAnalysis? analysis = elevationProfile.Analysis;

if (analysis is not null)
{
    foreach (IElevationProfileAnalysisProfile profile in analysis.Profiles ?? [])
    {
        Console.WriteLine($"Profile {profile}");
    }
}
```

## Create an analysis with ground and scene profiles

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ElevationProfileWidget#property:Analysis#2 hash: a03ea183bc31a32a -->

```razor
@* ArcGIS builds an ElevationProfileAnalysis with profiles of type "ground" and "scene", adds it to the
   scene and hands it to the widget. GeoBlazor nests the analysis inside the widget with the same
   profile lines. *@
<SceneView Longitude="-122.418" Latitude="37.775" ZIndex="12000" Tilt="70">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisImagery" />
        </Basemap>
        <Ground>
            <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
        </Ground>
    </Map>
    <ElevationProfileWidget>
        <ElevationProfileAnalysis>
            <ElevationProfileLineGround />
            <ElevationProfileLineScene />
        </ElevationProfileAnalysis>
    </ElevationProfileWidget>
</SceneView>
```
