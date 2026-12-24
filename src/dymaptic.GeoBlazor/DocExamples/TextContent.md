## Text content with attribute expressions

<!-- key: dymaptic.GeoBlazor.Components.TextContent#class:TextContent#1 hash: 62381d6153361a9b -->

```razor
@* Use curly braces to reference feature attributes in text content *@
<FeatureLayer Url="https://services.arcgis.com/.../FeatureServer/0">
    <PopupTemplate Title="Beverly Hills trees by block" OutFields="@(new[] { "*" })">
        <TextContent Text="There are {Point_Count} trees within census block {BLOCKCE10}" />
    </PopupTemplate>
</FeatureLayer>
```

## Text content with Arcade expressions

<!-- key: dymaptic.GeoBlazor.Components.TextContent#class:TextContent#2 hash: 52de47719957b0d4 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/.../FeatureServer/0">
    <PopupTemplate>
        @* Reference Arcade expressions with {expression/name} syntax *@
        <TextContent Text="The {expression/predominance-tree} species occurs more often than other tree species in the area." />
    </PopupTemplate>
</FeatureLayer>
```
