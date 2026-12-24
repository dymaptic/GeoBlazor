## Form bound to a layer

<!-- key: dymaptic.GeoBlazor.Components.FeatureFormViewModel#class:FeatureFormViewModel#1 hash: f791b694015c540a -->

```csharp
// ArcGIS: new FeatureForm({ viewModel: { map, layer } }). GeoBlazor: the view model binds to the
// layer that supplies the form's fields, and the widget takes the view model as a parameter.
var viewModel = new FeatureFormViewModel(featureFormLayer: layer);

var form = new FeatureFormWidget(viewModel: viewModel);
```

## Write the submitted values back to the feature

<!-- key: dymaptic.GeoBlazor.Components.FeatureFormViewModel#event:Submit#1 hash: 5d459c7e0770bd39 -->

```csharp
// ArcGIS: featureForm.on("submit", …), then featureForm.getValues() and applyEdits.
// GeoBlazor: the submit event carries the same updated values.
async Task OnFormSubmit(FeatureFormSubmitEvent submitEvent)
{
    foreach ((string field, object? value) in submitEvent.Values)
    {
        await feature.Attributes.AddOrUpdate(field, value);
    }

    await layer.ApplyEdits(new EditingEdits(UpdateFeatures: [feature]));
}
```

## Read the form values

<!-- key: dymaptic.GeoBlazor.Components.FeatureFormViewModel#method:GetValues#1 hash: 6368235efce5e35d -->

```csharp
// ArcGIS: formVM.getValues(), then layer.applyEdits({ updateFeatures: [{ attributes }] }).
// GeoBlazor awaits both calls.
var form = new FeatureFormWidget(viewModel: new FeatureFormViewModel(featureFormLayer: layer));

AttributesDictionary? values = await form.GetValues();

await layer.ApplyEdits(new EditingEdits(UpdateFeatures: [new Graphic(attributes: values)]));
```

## Submit the form from a Blazor button

<!-- key: dymaptic.GeoBlazor.Components.FeatureFormViewModel#method:Submit#1 hash: 3babc5771465e2f5 -->

```razor
@* ArcGIS calls formVM.submit() from a DOM button's click handler. GeoBlazor calls the same method
   from a Blazor button, and the widget's OnSubmit handler does the update. *@
<FeatureFormWidget @ref="_form" ViewModel="@_viewModel" OnSubmit="UpdateFeature" />

<button @onclick="SubmitForm">Update</button>

@code {
    private FeatureFormWidget? _form;
    private readonly FeatureFormViewModel _viewModel = new();

    private async Task SubmitForm()
    {
        // Fires the form's submit event.
        await _viewModel.Submit();
    }

    private async Task UpdateFeature(FeatureFormSubmitEvent submitEvent)
    {
        AttributesDictionary? updated = await _form.GetValues();

        Console.WriteLine($"submitted {updated?.Count ?? 0} value(s)");
    }
}
```

## Validate against the layer's contingent values

<!-- key: dymaptic.GeoBlazor.Components.FeatureFormViewModel#parameter:ValidateContingencyConstraints.Options#1 hash: bbab7158e8fbbac8 -->

```csharp
// ArcGIS runs this from a "value-change" listener. GeoBlazor has OnValueChange on the view model
// and the widget, and the view model's GetValues returns the dictionary validation takes.
FeatureFormViewModel? viewModel = await featureForm.GetViewModel();

Dictionary<string, AttributeValue>? values = await viewModel.GetValues();
string[]? errors = await viewModel.ValidateContingencyConstraints(values);

Console.WriteLine(errors is { Length: > 0 } ? $"{errors.Length} validation error(s)" : "no errors found!");
```

## Show a clicked feature in the form

<!-- key: dymaptic.GeoBlazor.Components.FeatureFormViewModel#property:Feature#1 hash: e806f19fd54fcfdb -->

```csharp
// ArcGIS: formVM.feature = hitTestResult.graphic, after a view click hit test.
// GeoBlazor has the same property, plus an awaited setter that also pushes it to the JavaScript form.
var viewModel = new FeatureFormViewModel();
var graphic = new Graphic();

viewModel.Feature = graphic;
await viewModel.SetFeature(graphic);
```
