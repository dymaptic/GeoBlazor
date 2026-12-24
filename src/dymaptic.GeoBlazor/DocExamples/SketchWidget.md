## Default update options

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SketchWidget#property:DefaultUpdateOptions#1 hash: 55bcb241cb087d70 -->

```razor
@* Highlights are off, both for the widget's update tools and for a single update call. *@
<SketchWidget DefaultUpdateOptions="@(new UpdateOptions(MultipleSelectionEnabled: false, HighlightOptions: new SketchHighlightOptions { Enabled = false }))" />

@code {
    private async Task ReshapeAsync(Graphic graphic)
    {
        var updateOptions = new UpdateOptions(MultipleSelectionEnabled: false,
            HighlightOptions: new SketchHighlightOptions { Enabled = false });

        await sketchViewModel.UpdateAsync(graphic, updateOptions);
    }
}
```

## Text symbol

<!-- key: dymaptic.GeoBlazor.Components.Widgets.SketchWidget#property:TextSymbol#1 hash: 6e85706c0c782c58 -->

```csharp
// The text symbol the sketch tools use when the user draws text.
SketchWidget sketch = new()
{
    ShowCreateToolsText = true,
    TextSymbol = new TextSymbol(text: "hello world")
};
```
