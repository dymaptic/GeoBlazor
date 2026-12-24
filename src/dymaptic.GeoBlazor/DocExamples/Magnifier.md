## Magnifier offset

<!-- key: dymaptic.GeoBlazor.Model.Magnifier#property:Offset#1 hash: 38b3864d92cc6b28 -->

```csharp
// ArcGIS: view.magnifier.offset = { x: view.magnifier.size / 2, y: view.magnifier.size / 2 }.
// GeoBlazor: the offset is a ScreenPoint on the Magnifier record, in pixels from the magnifier's corner.
var magnifier = new Magnifier
{
    Visible = true,
    Size = 200,
    Offset = new ScreenPoint(100, 100) // half of Size, which centers the map point in the lens
};
```

## Enable the magnifier

<!-- key: dymaptic.GeoBlazor.Model.Magnifier#class:Magnifier#1 hash: 4add4f8c0cdda72f -->

```razor
@* ArcGIS also assigns view.magnifier.position on every pointer-move. GeoBlazor takes the magnifier as a view
   parameter, so Position is set once when the record is built rather than tracked from the cursor. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4" Magnifier="@_magnifier" />

@code {
    private readonly Magnifier _magnifier = new()
    {
        Visible = true,
        Size = 200,
        Offset = new ScreenPoint(100, 100)
    };
}
```
