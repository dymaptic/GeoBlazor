## 3D text labels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol3DLayer#class:TextSymbol3DLayer#1 hash: e8fc1fbdf073ac29 -->

```razor
@* ArcGIS builds a label-3d symbol with a text symbol layer; GeoBlazor nests the same parts. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/USA_Counties/FeatureServer/0"
              LabelsVisible="true">
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.COUNTY" />
        <LabelSymbol3D>
            <TextSymbol3DLayer>
                <Symbol3DMaterial Color="@(new MapColor(49, 163, 84))" />
            </TextSymbol3DLayer>
        </LabelSymbol3D>
    </LabelClass>
</FeatureLayer>
```

## Size in pixels

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol3DLayer#property:Size#2 hash: 19849484caf5ec14 -->

```csharp
// ArcGIS: symbolLayer.size = "20px". A Dimension carries the unit, so the unit is explicit here.
var symbolLayer = new TextSymbol3DLayer { Size = new Dimension("20px") };
```

## Size in points

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol3DLayer#property:Size#3 hash: 97591ce7a3eacaae -->

```csharp
// ArcGIS: symbolLayer.size = "14pt". Points are the default unit, and naming them is clearer.
var symbolLayer = new TextSymbol3DLayer { Size = new Dimension("14pt") };
```

## Material color with alpha

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol3DLayer#property:Material#4 hash: 2ad46dbe69c51254 -->

```razor
@* ArcGIS: material: { color: { r, g, b, a } }. MapColor takes the four channels as one list. *@
<TextSymbol3DLayer>
    <Symbol3DMaterial Color="@(new MapColor(51, 51, 204, 0.7))" />
</TextSymbol3DLayer>
```

## Halo

<!-- key: dymaptic.GeoBlazor.Components.Symbols.TextSymbol3DLayer#property:Halo#1 hash: 5651a290ce24ace4 -->

```razor
@* ArcGIS: symbolLayer.halo = { color, size }. GeoBlazor renders the halo as a child. *@
<TextSymbol3DLayer>
    <Symbol3DHalo Color="@(new MapColor(255, 255, 255, 0.8))" Size="2" />
</TextSymbol3DLayer>
```
