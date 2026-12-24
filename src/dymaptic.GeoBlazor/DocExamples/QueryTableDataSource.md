## Query table in a dynamic sublayer

<!-- key: dymaptic.GeoBlazor.Components.QueryTableDataSource#class:QueryTableDataSource#1 hash: d5a9b9e27bafea76 -->

```csharp
// ArcGIS nests a query-table source inside a MapImageLayer sublayer. GeoBlazor builds the
// same tree, with the SQL the data source runs.
var queryTableDataSource = new QueryTableDataSource(
    workspaceId: "MyDatabaseWorkspaceIDSSR2",
    query: "SELECT * FROM ss6.gdb.Places",
    oidFields: "objectid");

var dataLayer = new DynamicDataLayer(queryTableDataSource);
await sublayer.SetSource(dataLayer);
```
