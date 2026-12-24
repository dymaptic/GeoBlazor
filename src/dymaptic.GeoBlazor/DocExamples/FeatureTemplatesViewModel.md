## Templates widget driven by a view model

<!-- key: dymaptic.GeoBlazor.Components.FeatureTemplatesViewModel#class:FeatureTemplatesViewModel#1 hash: 7330cb49a2cb9508 -->

```razor
@* ArcGIS builds a viewModel of { layers } and hands it to new FeatureTemplates({ viewModel }).
   GeoBlazor renders the view model as the widget's child. *@
<FeatureTemplatesWidget>
    <FeatureTemplatesViewModel Layers="@_layers" />
</FeatureTemplatesWidget>

@code {
    private readonly List<SubtypeGroupLayer> _layers =
    [
        new() { Url = "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Military/FeatureServer/2" },
        new() { Url = "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Military/FeatureServer/6" }
    ];
}
```

## React to a selected template

<!-- key: dymaptic.GeoBlazor.Components.FeatureTemplatesViewModel#event:Select#1 hash: af56b2ac7f09b89f -->

```razor
@* ArcGIS listens for templates.on("select"). GeoBlazor raises OnSelect with the item the user picked. *@
<FeatureTemplatesWidget>
    <FeatureTemplatesViewModel Layers="@_layers" OnSelect="OnTemplateSelected" />
</FeatureTemplatesWidget>

@code {
    private List<SubtypeGroupLayer> _layers = [];
    private IAnyEditingTemplateInfo? _selectedTemplate;

    private void OnTemplateSelected(SelectEvent selectEvent)
    {
        // The template the reader picked; its prototype supplies the default attributes for the new feature.
        _selectedTemplate = selectEvent.Template;
    }
}
```

## Filter templates by label

<!-- key: dymaptic.GeoBlazor.Components.FeatureTemplatesViewModel#property:FilterFunction#1 hash: b6aa56bc4cb9262a -->

```csharp
// ArcGIS: filterFunction(filter) keeps a template whose label contains "Street".
// GeoBlazor takes the same predicate as an expression tree that answers whether to keep the item.
Expression<Filter> streetOnly = filter => Task.FromResult(filter.Label?.Contains("Street") == true);

var viewModel = new FeatureTemplatesViewModel(onFilterFunction: streetOnly);
```

## Group templates into a custom section

<!-- key: dymaptic.GeoBlazor.Components.FeatureTemplatesViewModel#property:GroupBy#1 hash: 9f519536e58e48ee -->

```csharp
// ArcGIS: a groupBy function folds the military layers into one group.
// GeoBlazor names the group from the template it is sorting, and the widget takes that function.
Expression<FeatureTemplatesGroupByFunction> militaryGroup = template =>
    Task.FromResult(template.Label?.Contains("military") == true ? "All Military Templates" : template.Label ?? "");

var widget = new FeatureTemplatesWidget(onGroupByFunction: militaryGroup);
```

## Templates for a set of layers

<!-- key: dymaptic.GeoBlazor.Components.FeatureTemplatesViewModel#property:Layers#1 hash: e2eac3cd86ab9453 -->

```razor
@* ArcGIS: new FeatureTemplates({ layers: [militaryUnits, militaryHostile] }).
   Layers takes IFeatureTemplatesLayer, which this layer type implements. *@
<FeatureTemplatesWidget Layers="@_layers" />

@code {
    private readonly List<SubtypeGroupLayer> _layers =
    [
        new() { Url = "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Military/FeatureServer/2" },
        new() { Url = "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Military/FeatureServer/6" }
    ];
}
```
