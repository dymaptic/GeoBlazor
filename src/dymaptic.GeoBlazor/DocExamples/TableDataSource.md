## Table data source

<!-- key: dymaptic.GeoBlazor.Components.TableDataSource#class:TableDataSource#1 hash: e8d5fde8eedeef26 -->

```csharp
// ArcGIS nests this object as source.dataSource on a MapImageLayer sublayer.
// GeoBlazor has the same data source as TableDataSource.
var dataSource = new TableDataSource(
    workspaceId: "MyDatabaseWorkspaceIDSSR2",
    dataSourceName: "ss6.gdb.Railroads");

Console.WriteLine($"{dataSource.WorkspaceId}/{dataSource.DataSourceName}");
```
