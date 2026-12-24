## Join two tables in a dynamic sublayer

<!-- key: dymaptic.GeoBlazor.Components.JoinTableDataSource#class:JoinTableDataSource#1 hash: a1ee7be1663872a5 -->

```csharp
// ArcGIS nests the join inside a MapImageLayer sublayer source. GeoBlazor builds the same
// tree from typed parts: a map-layer source on the left, a data-layer over a table on the right.
var joinTableDataSource = new JoinTableDataSource(
    leftTableKey: "STATE_NAME",
    rightTableKey: "State",
    joinType: DynamicJoinType.LeftOuterJoin,
    leftTableSource: new DynamicMapLayer(mapLayerId: 3),
    rightTableSource: new DynamicDataLayer(
        new TableDataSource(
            workspaceId: "CensusFileGDBWorkspaceID",
            dataSourceName: "ancestry")));

// The join is what a sublayer's data-layer source carries.
await sublayer.SetSource(new DynamicDataLayer(joinTableDataSource));
```
