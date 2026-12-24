## Filtered find paths configuration

<!-- key: dymaptic.GeoBlazor.Components.CIMFilteredFindPathsConfiguration#class:CIMFilteredFindPathsConfiguration#1 hash: 0824c447e3df6663 -->

```csharp
// ArcGIS passes this configuration to knowledgeGraphService.executeFindPaths().
var configuration = new CIMFilteredFindPathsConfiguration
{
    Name = "exampleFFPconfiguration",
    OriginEntities = [new CIMFilteredFindPathsEntity { ID = devPathStart, EntityTypeName = "User" }],
    DestinationEntities = [new CIMFilteredFindPathsEntity { ID = devPathEnd, EntityTypeName = "Species" }],
    PathFilters =
    [
        new CIMFilteredFindPathsPathFilter
        {
            ItemTypeName = "Observation",
            ItemType = CIMFilteredFindPathsPathFilterItemType.Entity,
            // ArcGIS names this filter type "Include".
            FilterType = FilterType.IncludeOnly
        }
    ],
    DefaultTraversalDirectionType = TraversalDirectionType.Any,
    EntityUsage = FilteredFindPathsEntityUsageType.EachPair,
    PathMode = PathMode.All,
    MinPathLength = 1,
    MaxPathLength = 8,
    MaxCountPaths = 100000
};
```
