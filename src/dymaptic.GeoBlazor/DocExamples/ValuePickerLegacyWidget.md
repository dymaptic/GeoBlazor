## React to a value change

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#event:PropertyChange#1 hash: e1becb7f2dca26fd -->

```csharp
// ArcGIS listens for arcgisPropertyChange. GeoBlazor exposes the changed value as OnValueChange.
valuePicker.OnValueChange = value =>
{
    layer.RasterFunction = new RasterFunction { FunctionName = valuePicker.Values?[0] };

    return Task.CompletedTask;
};
```

## Next

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#method:Next#1 hash: 127c742f44db23c6 -->

```csharp
// A slider component from 0 to 3, starting at 0, then advanced by one.
valuePicker.Component = new ValuePickerSlider(min: 0, max: 3, steps: [0, 1, 2, 3]);
valuePicker.Values = ["0"];

await valuePicker.Next();
```

## Play

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#method:Play#1 hash: 27cfd6c893406ad6 -->

```csharp
// A looping value picker that walks 0, 1, 2, 3, then starts over.
valuePicker.Component = new ValuePickerSlider(min: 0, max: 3, steps: [0, 1, 2, 3]);
valuePicker.Loop = true;
valuePicker.Values = ["0"];

await valuePicker.Play();
```

## Previous

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#method:Previous#1 hash: f4b37f6ef2c76627 -->

```csharp
valuePicker.Component = new ValuePickerSlider(min: 0, max: 3, steps: [0, 1, 2, 3]);
valuePicker.Values = ["3"];

await valuePicker.Previous();
```

## CanNext

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:CanNext#1 hash: 36c0c65c7f264a18 -->

```csharp
// Check canNext before advancing, so the picker stops at the end of the collection.
valuePicker.Component = new ValuePickerCollection(collection: ["topo-vector", "streets", "osm"]);
valuePicker.Values = ["topo-vector"];

if (valuePicker.CanNext == true)
{
    await valuePicker.Next();
}
else
{
    Console.WriteLine("Already at the end of the collection. Press 'previous' instead.");
}
```

## CanPlay

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:CanPlay#1 hash: 04e99c62d5f2e697 -->

```csharp
if (valuePicker.CanPlay == true)
{
    await valuePicker.Play();
}
else
{
    Console.WriteLine("Cannot play this collection.");
}
```

## CanPrevious

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:CanPrevious#1 hash: d22646eaa4e5572f -->

```csharp
if (valuePicker.CanPrevious == true)
{
    await valuePicker.Previous();
}
else
{
    Console.WriteLine("Already at the beginning of the collection. Press 'next' instead.");
}
```

## Caption

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:Caption#1 hash: 8a28d0f49d614f7f -->

```csharp
valuePicker.Component = new ValuePickerCombobox(items: ["Newton", "Einstein"]);
valuePicker.Caption = "Scientist";
```

## Component

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:Component#1 hash: b6edf68b3d8251b7 -->

```csharp
// A slider from 0 to 10 whose labels read as kilometers.
valuePicker.Component = new ValuePickerSlider(min: 0, max: 10,
    steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

valuePicker.Values = ["0"];
```

## Layout

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:Layout#1 hash: 2c6e57c6c78fca93 -->

```csharp
valuePicker.Component = new ValuePickerSlider(min: 0, max: 10);
valuePicker.Values = ["0"];
valuePicker.Layout = "vertical";
```

## Loop

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:Loop#1 hash: cf6b7e1a1d46874c -->

```csharp
valuePicker.Component = new ValuePickerSlider(min: 0, max: 10);
valuePicker.Values = ["0"];
valuePicker.Loop = true;

await valuePicker.Play();
```

## Play rate

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:PlayRate#1 hash: c0746f2896be8d07 -->

```csharp
// A hundred milliseconds per step walks 0 to 10 in one second.
valuePicker.Component = new ValuePickerSlider(min: 0, max: 10,
    steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

valuePicker.Values = ["0"];
valuePicker.PlayRate = 100;

await valuePicker.Play();
```

## Values

<!-- key: dymaptic.GeoBlazor.Components.Widgets.ValuePickerLegacyWidget#property:Values#1 hash: 97de9cc9c73bb18a -->

```csharp
valuePicker.Component = new ValuePickerCollection(collection: ["topo-vector", "streets", "osm"]);
valuePicker.Values = ["topo-vector"];
```
