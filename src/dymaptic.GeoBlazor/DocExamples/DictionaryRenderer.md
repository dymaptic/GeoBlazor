## Dictionary renderer from a style file

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DictionaryRenderer#class:DictionaryRenderer#1 hash: 4a5f2136472fa99d -->

```razor
@* fieldMap maps the dictionary symbols' fields onto the layer's fields. *@
<FeatureLayer Url="http://url.to.service">
    <DictionaryRenderer Url="./alternative-fuel-stations"
                        FieldMap="@(new Dictionary<string, string>
                                    {
                                        ["fuel_type"] = "Fuel_Type_Code",
                                        ["name"] = "Station_Name"
                                    })"
                        Config="@(new Dictionary<string, string> { ["show_label"] = "false" })" />
</FeatureLayer>
```

## Renderer config

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DictionaryRenderer#property:Config#1 hash: f3ee43f639c75c15 -->

```csharp
// config is a free-form dictionary of style settings.
DictionaryRenderer renderer = new()
{
    Config = new Dictionary<string, string> { ["show_label"] = "true" }
};
```

## Field map

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DictionaryRenderer#property:FieldMap#1 hash: af8cb4bfacda1666 -->

```csharp
DictionaryRenderer renderer = new();

renderer.FieldMap = new Dictionary<string, string>
{
    ["fuel_type"] = "Fuel_Type_Code",
    ["connector_types"] = "EV_Connector_Types",
    ["network"] = "EV_Network",
    ["name"] = "Station_Name"
};
```

## Scale the symbols by an expression

<!-- key: dymaptic.GeoBlazor.Components.Renderers.DictionaryRenderer#property:ScaleExpressionTitle#1 hash: 6ee5fcc8b3284829 -->

```csharp
DictionaryRenderer renderer = new();

renderer.ScaleExpression = "IIF($feature.symbolset == 10, 2, 1)";
renderer.ScaleExpressionTitle = "Scale by symbol set";
```
