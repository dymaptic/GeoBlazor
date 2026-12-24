## Selection change event info

<!-- key: dymaptic.GeoBlazor.Events.SketchSelectionChangeEventInfo#class:SketchSelectionChangeEventInfo#1 hash: d027fb425c10c5f6 -->

```razor
<SketchWidget OnUpdate="OnUpdate" />

@code {
    private void OnUpdate(UpdateEvent updateEvent)
    {
        // ArcGIS: event.toolEventInfo.type === "selection-change".
        if (updateEvent.ToolEventInfo is SketchSelectionChangeEventInfo selectionChange)
        {
            if (selectionChange.Added.Count > 0)
            {
                // The graphic is being added to the current selection.
                Console.WriteLine(selectionChange.Added.First().Geometry?.Type);
            }
            else
            {
                // The graphic is being removed from the current selection.
                Console.WriteLine(selectionChange.Removed.First().Geometry?.Type);
            }
        }
    }
}
```
