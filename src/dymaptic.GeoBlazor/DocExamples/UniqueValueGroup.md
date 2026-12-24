## Group unique values by category

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueGroup#class:UniqueValueGroup#1 hash: 0f2fe61ba4ca1b92 -->

```razor
@* GeoBlazor: UniqueValueGroups organize unique value classes under headings. *@
<FeatureLayer Url="https://services.arcgis.com/...">
    <UniqueValueRenderer Field="zonecode">
        <UniqueValueGroup Heading="Commercial">
            <UniqueValueClass Label="C-2 | Community Commercial" Values="@(new[] { "C-1", "C-2" })">
                <SimpleFillSymbol Color="@(new MapColor(255, 179, 219))" />
            </UniqueValueClass>
            <UniqueValueClass Label="C-3 | Major Commercial" Values="@(new[] { "C-3" })">
                <SimpleFillSymbol Color="@(new MapColor(255, 0, 0))" />
            </UniqueValueClass>
        </UniqueValueGroup>
        <UniqueValueGroup Heading="Residential">
            <UniqueValueClass Label="R-1 | Low-Density Residential" Values="@(new[] { "R-1" })">
                <SimpleFillSymbol Color="@(new MapColor(255, 255, 224))" />
            </UniqueValueClass>
            <UniqueValueClass Label="R-3 | Limited High-Density Residential" Values="@(new[] { "R-3" })">
                <SimpleFillSymbol Color="@(new MapColor(255, 214, 0))" />
            </UniqueValueClass>
            <UniqueValueClass Label="R-4 | High-Density Residential" Values="@(new[] { "R-4" })">
                <SimpleFillSymbol Color="@(new MapColor(255, 166, 0))" />
            </UniqueValueClass>
        </UniqueValueGroup>
        <UniqueValueGroup Heading="Other">
            <UniqueValueClass Label="S | Special Area" Values="@(new[] { "S-DW", "S-DR", "S-RP", "S-JW", "S-RN", "S-WS" })">
                <SimpleFillSymbol Color="@(new MapColor(161, 237, 237))" />
            </UniqueValueClass>
        </UniqueValueGroup>
    </UniqueValueRenderer>
</FeatureLayer>
```

## Set classes on a group

<!-- key: dymaptic.GeoBlazor.Components.UniqueValueGroup#property:Classes#1 hash: 08b20139ef7fe65f -->

```csharp
var commercialGroup = new UniqueValueGroup();

// GeoBlazor: Set the Classes property with a list of UniqueValueClass objects.
commercialGroup.Classes = new[]
{
    new UniqueValueClass(
        label: "C-2 | Community Commercial",
        values: new[] { "C-1", "C-2" },
        symbol: new SimpleFillSymbol(color: new MapColor(255, 179, 219))
    ),
    new UniqueValueClass(
        label: "C-3 | Major Commercial",
        values: new[] { "C-3" },
        symbol: new SimpleFillSymbol(color: new MapColor(255, 0, 0))
    )
};
await commercialGroup.SetClasses(commercialGroup.Classes);
```
