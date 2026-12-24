## Redo the last vertex

<!-- key: dymaptic.GeoBlazor.Components.DrawAction#method:Redo#1 hash: e7a9f9ada1aebcd1 -->

```csharp
// ArcGIS: if (action.canRedo()) { action.redo(); } GeoBlazor awaits the same pair.
if (await action.CanRedo() == true)
{
    await action.Redo();
}
```

## Undo the last vertex

<!-- key: dymaptic.GeoBlazor.Components.DrawAction#method:Undo#1 hash: 8b0d7516ec5c225e -->

```csharp
// ArcGIS: if (action.canUndo()) { action.undo(); } GeoBlazor awaits the same pair.
if (await action.CanUndo() == true)
{
    await action.Undo();
}
```
