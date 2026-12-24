## Viewshed analysis

<!-- key: dymaptic.GeoBlazor.Components.Viewshed#class:Viewshed#1 hash: b189d4440c3adaa8 -->

```razor
@* Create a viewshed analysis and add it to the view *@
<SceneView>
    <Map />
    <ViewshedAnalysis>
        <Viewshed FarDistance="900"
                  Heading="64"
                  Tilt="84"
                  HorizontalFieldOfView="85"
                  VerticalFieldOfView="52">
            <Point X="-9754426" Y="5143111" Z="330">
                <SpatialReference Wkid="102100" LatestWkid="3857" />
            </Point>
        </Viewshed>
    </ViewshedAnalysis>
</SceneView>
```
