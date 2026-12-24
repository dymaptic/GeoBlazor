## Create field configurations

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#method:CreateFieldConfigurations#1 hash: 0f8ffd536d9687a5 -->

```csharp
var layer = new CatalogFootprintLayer();

// ArcGIS also assigns the result to layer.fieldConfigurations; GeoBlazor awaits the same call.
FieldConfiguration[]? fieldConfigs = await layer.CreateFieldConfigurations();
layer.FieldConfigurations = fieldConfigs;
```

## Label the footprint layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#property:LabelingInfo#1 hash: 25ae6a0a16cb1043 -->

```csharp
var catalogLayer = new CatalogLayer(url: "https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer");

await catalogLayer.Load();

// ArcGIS sets footprintLayer.labelingInfo = [statesLabelClass]. GeoBlazor hands you the footprint
// layer from the catalog layer, then takes the label classes.
CatalogFootprintLayer? footprintLayer = catalogLayer.FootprintLayer;

if (footprintLayer is not null)
{
    await footprintLayer.SetLabelingInfo(
    [
        new LabelClass
        {
            LabelExpressionInfo = new LabelExpressionInfo { Expression = "$feature.NAME" },
            Symbol = new TextSymbol
            {
                Color = new MapColor("black"),
                HaloColor = new MapColor("white"),
                HaloSize = new Dimension(1)
            }
        }
    ]);
}
```

## Footprint renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#property:Renderer#1 hash: 913a2c766c3881ac -->

```csharp
var catalogLayer = new CatalogLayer(url: "https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer");

await catalogLayer.Load();

CatalogFootprintLayer? footprintLayer = catalogLayer.FootprintLayer;

if (footprintLayer is not null)
{
    // A pink fill with a thin white outline for every footprint.
    await footprintLayer.SetRenderer(
        new SimpleRenderer(symbol: new SimpleFillSymbol(
            outline: new Outline(color: new MapColor("white"), width: 0.5),
            color: new MapColor(245, 40, 145, 0.8))));
}
```

## Field domain of a footprint's field

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#parameter:GetFieldDomain.Options#1 hash: 67df0f88439db5b5 -->

```csharp
// ArcGIS passes { feature: … } as an options object; GeoBlazor takes the feature as an argument.
FeatureSet? results = await footprintLayer.QueryFeatures();
Graphic? feature = results?.Features?.FirstOrDefault();

if (feature is not null)
{
    IDomainUnion? domain = await footprintLayer.GetFieldDomain("Height", feature);

    // A range domain carries the valid minimum and maximum values.
    if (domain is RangeDomain rangeDomain)
    {
        Console.WriteLine($"{rangeDomain.MinValue} to {rangeDomain.MaxValue}");
    }
}
```

## Display the layer's time extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#property:UseViewTime#1 hash: d469a30916783331 -->

```csharp
// UseViewTime is read-only in GeoBlazor: the layer reports whether it honors the view's time extent.
if (footprintLayer.UseViewTime == true)
{
    TimeExtent? viewTime = await view.GetTimeExtent();

    Console.WriteLine($"Displaying data between: {viewTime?.Start} - {viewTime?.End}");
}
```

## OutFields belong to the catalog layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#property:OutFields#1 hash: 16e71e710f257c83 -->

```razor
@* ArcGIS sets outFields on the footprint layer. In GeoBlazor the footprint layer's OutFields is
   read-only, so the fields are set on the catalog layer and the footprint layer derives them. *@
<CatalogLayer Url="https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer"
              OutFields="@(["*"])" />
```

## A subset of footprint fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#property:OutFields#2 hash: 5af429e6b06f2797 -->

```razor
@* The catalog layer's OutFields also feeds the footprint layer's client-side filtering and querying. *@
<CatalogLayer Url="https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer"
              OutFields="@(["NAME", "POP_2010", "FIPS", "AREA"])" />
```

## OutFields for a catalog layer from a web map

<!-- key: dymaptic.GeoBlazor.Components.Layers.CatalogFootprintLayer#property:OutFields#3 hash: 5dd11c46b5350037 -->

```razor
@* The ArcGIS sample reaches into a loaded web map to set the layer's outFields; in GeoBlazor the
   catalog layer carries the fields for its footprint layer. *@
<CatalogLayer Url="https://services3.arcgis.com/TVDq0jswpjtt1Xia/arcgis/rest/services/PNW_Forest_Fuels_Inventory_Status/FeatureServer"
              OutFields="@(["*"])" />
```
