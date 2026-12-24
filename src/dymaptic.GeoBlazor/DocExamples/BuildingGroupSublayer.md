## Load every sublayer in a building group

<!-- key: dymaptic.GeoBlazor.Components.BuildingGroupSublayer#method:LoadAll#1 hash: 6f09f9463c70eb68 -->

```csharp
var groupSublayer = new BuildingGroupSublayer(title: "Full model");

// ArcGIS: buildingGroupSublayer.loadAll().catch(…).then(…). GeoBlazor awaits the same call; a sublayer
// that fails to load surfaces as an exception, so catch it to ignore that failure.
try
{
    await groupSublayer.LoadAll();
}
catch (Exception)
{
    // Ignore any failed sublayers.
}
```
