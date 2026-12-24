## DisplayFilterInfoMode

<!-- key: dymaptic.GeoBlazor.Enums.DisplayFilterInfoMode#class:DisplayFilterInfoMode#1 hash: cdb99cafe6fde041 -->

```csharp
// ArcGIS reads layer.displayFilterInfo.filters to build a dropdown and writes activeFilterId when it changes.
// GeoBlazor exposes the same state as a settable DisplayFilterInfo parameter on the layer.
DisplayFilterInfo? info = layer.DisplayFilterInfo;

foreach (DisplayFilter filter in info?.Filters ?? [])
{
    Console.WriteLine($"{filter.Title} ({filter.DisplayFilterId})");
}

layer.DisplayFilterInfo = new DisplayFilterInfo(
    ActiveFilterId: selectedFilterId,
    Filters: info?.Filters,
    Mode: DisplayFilterInfoMode.Manual);
```
