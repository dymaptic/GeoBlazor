## Hide lasso selection tool

<!-- key: dymaptic.GeoBlazor.Components.SketchVisibleElements#class:SketchVisibleElements#1 hash: bd9ac00e57c57cce -->

```csharp
// ArcGIS: sketch.visibleElements = { selectionTools: { "lasso-selection": false } }.
// GeoBlazor: use the HideSelectionToolsLassoSelection property on SketchWidget.
var sketchWidget = new SketchWidget(
    hideSelectionToolsLassoSelection: true
);
```

## Hide snapping controls elements

<!-- key: dymaptic.GeoBlazor.Components.SketchVisibleElements#class:SketchVisibleElements#2 hash: 85ed1727a01b4fb8 -->

```csharp
// ArcGIS: sketch.visibleElements = { snappingControlsElements: { featureEnabledToggle: false, layerList: false } }.
// GeoBlazor: use the Hide* properties on SketchWidget.
var sketchWidget = new SketchWidget(
    hideSnappingControlsElementsFeatureEnabledToggle: true,
    hideSnappingControlsElementsLayerList: true
);
```

## Hide undo/redo menu

<!-- key: dymaptic.GeoBlazor.Components.SketchVisibleElements#class:SketchVisibleElements#3 hash: 1e35dc749949701f -->

```csharp
// ArcGIS: sketch.visibleElements = { undoRedoMenu: false }.
// GeoBlazor: use the HideUndoRedoMenu property on SketchWidget.
var sketchWidget = new SketchWidget(
    hideUndoRedoMenu: true
);
```
