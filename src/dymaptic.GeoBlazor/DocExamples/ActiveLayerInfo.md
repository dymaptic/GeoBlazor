## Hide layers that are not in the current view

<!-- key: dymaptic.GeoBlazor.Model.ActiveLayerInfo#property:HideLayersNotInCurrentView#1 hash: 7aa4c24bbb9513a3 -->

```csharp
// ArcGIS: legend.hideLayersNotInCurrentView = true. GeoBlazor keeps the flag on each ActiveLayerInfo, so the
// legend's infos are rebuilt with the new value.
IReadOnlyList<ActiveLayerInfo>? infos = await legendWidget.GetActiveLayerInfos();

if (infos is not null)
{
    await legendWidget.SetActiveLayerInfos(
        [.. infos.Select(info => info with { HideLayersNotInCurrentView = true })]);
}
```

## Show only chosen sublayers

<!-- key: dymaptic.GeoBlazor.Model.ActiveLayerInfo#property:SublayerIds#1 hash: 97259dd31af5d45a -->

```csharp
// ArcGIS: activeLayerInfo.sublayerIds = [1, 2]. GeoBlazor: the same list, typed as longs, set the same way.
IReadOnlyList<ActiveLayerInfo>? infos = await legendWidget.GetActiveLayerInfos();

if (infos is not null)
{
    await legendWidget.SetActiveLayerInfos(
        [.. infos.Select(info => info with { SublayerIds = [1, 2] })]);
}
```
