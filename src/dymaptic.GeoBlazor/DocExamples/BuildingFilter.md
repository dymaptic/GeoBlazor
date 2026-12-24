## Filter by building level

<!-- key: dymaptic.GeoBlazor.Model.BuildingFilter#class:BuildingFilter#1 hash: ee2f7fd8968699ca -->

```csharp
// ArcGIS: buildingLayer.filters = [new BuildingFilter({ filterBlocks })] plus activeFilterId.
// GeoBlazor adds the filter through AddToFilters and then activates it by id. The wire-frame filter
// mode's edge styling is not exposed, so the block carries the expression alone.
BuildingFilter buildingFilter = new()
{
    BuildingFilterId = "third-floor",
    Name = "Third floor",
    FilterBlocks =
    [
        new BuildingFilterBlock { FilterExpression = "BldgLevel = 3" }
    ]
};

await buildingLayer.AddToFilters(buildingFilter);
await buildingLayer.SetActiveFilterId("third-floor");
```
