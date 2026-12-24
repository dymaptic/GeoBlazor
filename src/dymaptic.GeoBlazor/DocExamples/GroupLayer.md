## Load all layers and tables

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#method:LoadAll#1 hash: c1fdc54aaa4bafc0 -->

```csharp
var groupLayer = new GroupLayer();

try
{
    // Loads every layer and table in the group.
    await groupLayer.LoadAll();
}
catch (Exception)
{
    // Ignore the resources that failed to load.
}
```

## Find a layer by title

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:AllLayers#1 hash: d843be3583164d55 -->

```csharp
var groupLayer = new GroupLayer();

await groupLayer.LoadAll();

// AllLayers flattens nested groups, so a layer inside a sub-group is still found.
Layer? counties = groupLayer.AllLayers?.FirstOrDefault(layer => layer.Title == "US Counties");

if (counties is not null)
{
    await counties.SetVisible(false);
}
```

## Find a table by title

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:AllTables#1 hash: 997daf4b134791eb -->

```csharp
var groupLayer = new GroupLayer();

await groupLayer.LoadAll();

// A table is a FeatureLayer whose IsTable is true; AllTables holds only those.
Layer? countiesTable = groupLayer.AllTables?.FirstOrDefault(table => table.Title == "US Counties");

Console.WriteLine(countiesTable?.Title ?? "No US Counties table in this group.");
```

## Insert a layer at a position

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#parameter:Add.Index#1 hash: f69b75895059b96a -->

```csharp
var groupLayer = new GroupLayer();

// ArcGIS pushes onto the layers collection; GeoBlazor inserts at a known position.
await groupLayer.Add(
    new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3"),
    index: 0);
```

## Layers as a collection parameter

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:Layers#2 hash: 75ea0dfc8e3d13b2 -->

```csharp
// ArcGIS offers four ways in: the constructor array, add(), addMany() and layers.push().
// GeoBlazor takes the layers as one parameter, in map order.
var map = new Map
{
    Layers =
    [
        new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3"),
        new GraphicsLayer()
    ]
};
```

## In-memory table

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:Tables#3 hash: 92d98ef40df06a11 -->

```csharp
// A tree survey held in memory: the fields describe the schema, and the graphics hold only attributes.
var table = new FeatureLayer
{
    ObjectIdField = "ObjectID",
    Fields =
    [
        new Field { Name = "ObjectID", Alias = "ObjectID", Type = FieldType.Oid },
        new Field { Name = "tree_type", Alias = "Tree type", Type = FieldType.String },
        new Field { Name = "species", Alias = "Species", Type = FieldType.String }
    ],
    Source =
    [
        new Graphic(attributes: new AttributesDictionary(new Dictionary<string, object?>
        {
            ["tree_type"] = "deciduous",
            ["species"] = "maple",
            ["ObjectID"] = 2
        })),
        new Graphic(attributes: new AttributesDictionary(new Dictionary<string, object?>
        {
            ["tree_type"] = "coniferous",
            ["species"] = "pine",
            ["ObjectID"] = 3
        }))
    ]
};

// ArcGIS pushes the table into map.tables; GeoBlazor passes it through the Tables parameter.
var map = new Map { Tables = [table] };
```

## Persist a table to a web map

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:Tables#2 hash: a549eec582c187a1 -->

```csharp
// A web map takes tables through the same Tables parameter a Map uses.
var webMap = new WebMap
{
    PortalItem = new PortalItem { PortalItemId = "f2e9b762544945f390ca4ac3671cfa72" },
    Tables =
    [
        new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Crash_details_table/FeatureServer/0")
    ]
};

// Write the view's current state back into the web map, then save it as a new item.
// view is the MapView the app renders the web map in.
await webMap.UpdateFrom(view);
PortalItem? saved = await webMap.SaveAs(new PortalItem { Title = "New WebMap" });

Console.WriteLine(saved?.PortalItemId);
```

## Insert layers at a position

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#parameter:AddMany.Index#1 hash: a6fb6769f3ee40f7 -->

```csharp
var map = new Map();
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/0");
var layer2 = new GraphicsLayer();

// ArcGIS adds through addMany() and layers.push(); GeoBlazor's AddMany also takes where to insert.
await map.AddMany([layer, layer2], index: 0);
```

## A layer and its table

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:Tables#1 hash: d2dfd7607d4d9971 -->

```csharp
// The service publishes one layer and one table. The layer draws; the table goes in Tables.
var map = new Map
{
    Layers =
    [
        new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/SF311/FeatureServer/0")
    ],
    Tables =
    [
        new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/SF311/FeatureServer/1")
    ]
};
```

## Move a layer to another group

<!-- key: dymaptic.GeoBlazor.Components.Layers.GroupLayer#property:Layers#1 hash: f37d5a9a2ba2908e -->

```csharp
var groupA = new GroupLayer();
var groupB = new GroupLayer();
var layer = new GraphicsLayer();

// ArcGIS removes a layer from its first collection implicitly when it joins a second one.
// In GeoBlazor a layer belongs to one parent at a time, so the move is explicit.
await groupA.Remove(layer);
await groupB.Add(layer);
```
