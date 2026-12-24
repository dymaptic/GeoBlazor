## Dimension style with text and line formatting

<!-- key: dymaptic.GeoBlazor.Components.DimensionSimpleStyle#class:DimensionSimpleStyle#1 hash: bff1af6b383298c5 -->

```razor
<SceneView Longitude="-117.19" Latitude="34.05" Zoom="15">
    @* ArcGIS passes the style to the analysis constructor; GeoBlazor renders it as the analysis's child. *@
    <DimensionAnalysis Dimensions="@_dimensions">
        <DimensionSimpleStyle Color="@(new MapColor(255, 255, 255))"
                             LineSize="@(new Dimension(1.5))"
                             TextBackgroundColor="@(new MapColor(255, 255, 255))"
                             TextColor="@(new MapColor(0, 0, 0))"
                             FontSize="@(new Dimension(9))" />
    </DimensionAnalysis>
</SceneView>

@code {
    private readonly IReadOnlyList<LengthDimension> _dimensions =
    [
        new LengthDimension(StartPoint: new Point(-117.19, 34.05), EndPoint: new Point(-117.18, 34.06))
    ];
}
```
