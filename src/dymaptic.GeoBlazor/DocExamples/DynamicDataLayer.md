## A dynamic data layer joined to a table

<!-- key: dymaptic.GeoBlazor.Components.DynamicDataLayer#class:DynamicDataLayer#1 hash: 58360cf5c5ff18ec -->

```razor
@* ArcGIS describes the source as nested plain objects of type "join-table", "map-layer", and "table";
   GeoBlazor renders the same tree as components. The first table source is the left side of the join,
   the second is the right. *@
<DynamicDataLayer>
    <JoinTableDataSource LeftTableKey="STATE_NAME"
                         RightTableKey="State"
                         JoinType="DynamicJoinType.LeftOuterJoin">
        <DynamicMapLayer MapLayerId="3" />
        <DynamicDataLayer>
            @* A table in a registered workspace that has no geometries. *@
            <TableDataSource WorkspaceId="CensusFileGDBWorkspaceID" DataSourceName="ancestry" />
        </DynamicDataLayer>
    </JoinTableDataSource>
</DynamicDataLayer>
```
