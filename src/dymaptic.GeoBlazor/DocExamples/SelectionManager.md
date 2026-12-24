## Create and use selection manager

<!-- key: dymaptic.GeoBlazor.Components.SelectionManager#class:SelectionManager#1 hash: 4c909d4d9cafdd64 -->

```csharp
// Create a selection manager, set its view, and add a layer to its sources
var selectionManager = new SelectionManager
{
    Sources = [featureLayer]
};

// Select features with specified Object IDs
await selectionManager.Replace(featureLayer, new[] {
    new ObjectId(1),
    new ObjectId(2),
    new ObjectId(3)
});
```

## Sync sources

<!-- key: dymaptic.GeoBlazor.Components.SelectionManager#method:SyncSources#1 hash: d880ddae072448db -->

```csharp
// Add a layer to the view's map after the selection manager is created.
// Then call SyncSources to update the selection manager with the new layer.
var selectionManager = new SelectionManager();
// (layer added to map separately)
await selectionManager.SyncSources();
```

## Set sources on creation

<!-- key: dymaptic.GeoBlazor.Components.SelectionManager#property:Sources#1 hash: 8a8cb5cddceeedb7 -->

```csharp
// Create a selection manager and set its sources
var selectionManager = new SelectionManager
{
    Sources = [featureLayer]
};
```

## Modify sources

<!-- key: dymaptic.GeoBlazor.Components.SelectionManager#property:Sources#2 hash: dbc73b03f8d2c0d6 -->

```csharp
// Add or replace sources on an existing selection manager
await selectionManager.AddToSources(anotherFeatureLayer);

// Or replace the entire sources list
await selectionManager.SetSources([differentFeatureLayer]);
```
