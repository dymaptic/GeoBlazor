## Add a focus area

<!-- key: dymaptic.GeoBlazor.Components.FocusAreas#class:FocusAreas#1 hash: 0f21d7008ca42244 -->

```csharp
// ArcGIS: map.focusAreas.areas.add(focusArea); map.focusAreas.style = "dark".
// GeoBlazor builds the same object and hands it to the view, which owns FocusAreas.
var focusArea = new FocusArea
{
    Outline = new FocusAreaOutline(new MapColor(new double[] { 255, 128, 128, 0.55 })),
    Geometries =
    [
        new Polygon(rings:
        [
            new MapPath(
                new MapPoint(1288603, 6130075),
                new MapPoint(1288415, 6130021),
                new MapPoint(1288459, 6130133),
                new MapPoint(1288603, 6130075))
        ])
    ]
};

var focusAreas = new FocusAreas
{
    Style = FocusAreasStyle.Dark,
    Areas = [focusArea]
};

await mapView.SetFocusAreas(focusAreas);
```
