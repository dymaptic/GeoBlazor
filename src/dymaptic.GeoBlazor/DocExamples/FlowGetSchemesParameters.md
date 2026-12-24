## Flow scheme request

<!-- key: dymaptic.GeoBlazor.Model.FlowGetSchemesParameters#class:FlowGetSchemesParameters#1 hash: 37803d43ec67d1c9 -->

```csharp
// ArcGIS: primaryScheme.clone(), where the scheme came from getSchemes(). GeoBlazor has no scheme
// generator and records are immutable, so a copy needs no clone; the request record is built instead.
var parameters = new FlowGetSchemesParameters
{
    BasemapTheme = BasemapTheme.Dark,
    Theme = FlowTheme.WaveFront
};
```
