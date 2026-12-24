## Sublayers of a map image layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#class:Sublayer#1 hash: df4ee2660aadefd5 -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    @* Only the four sublayers listed here are included; every other service sublayer is left out. *@
    <Sublayer SublayerId="3" DefinitionExpression="pop2000 &gt; 40000000" />
    @* Sublayer 2 keeps the rendering and labels the service defines. *@
    <Sublayer SublayerId="2" />
    @* Sublayer 1 is part of the layer but hidden. *@
    <Sublayer SublayerId="1" Visible="false" />
    @* Sublayer 0 gets a new renderer and new label expression, drawn on the fly. *@
    <Sublayer SublayerId="0">
        <ClassBreaksRenderer Field="POP2007" />
        <LabelClass>
            <LabelExpressionInfo Expression="$feature.STATE_NAME" />
            <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
                <MapFont Size="10" />
            </TextSymbol>
        </LabelClass>
    </Sublayer>
</MapImageLayer>
```

## Include only named sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:SublayerId#1 hash: 93fd3dd548239cfa -->

```razor
@* The service has four sublayers; listing three of them leaves the fourth out of the layer. *@
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    <Sublayer SublayerId="2" />
    <Sublayer SublayerId="1" />
    <Sublayer SublayerId="0" />
</MapImageLayer>
```

## Sublayer id with its own renderer and labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:SublayerId#2 hash: 8e5b603595e0198e -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    <Sublayer SublayerId="2">
        @* Replaces the service's renderer; set the breaks here. *@
        <ClassBreaksRenderer Field="POP2007" />
    </Sublayer>
    <Sublayer SublayerId="1">
        <LabelClass>
            <LabelExpressionInfo Expression="$feature.STATE_NAME" />
            <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
                <MapFont Size="10" />
            </TextSymbol>
        </LabelClass>
    </Sublayer>
    @* Keeps the service's styling but hides the sublayer. *@
    <Sublayer SublayerId="0" Visible="false" />
</MapImageLayer>
```

## Include and hide sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Visible#1 hash: 77889a3e189e12ac -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    @* Sublayer 0 is visible by default; sublayer 1 is added but hidden. *@
    <Sublayer SublayerId="0" />
    <Sublayer SublayerId="1" Visible="false" />
</MapImageLayer>
```

## Sublayer opacity

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Opacity#1 hash: 12a739b95bc25917 -->

```csharp
// ArcGIS: layer.findSublayerById(0).opacity = 0.5. GeoBlazor awaits the lookup and the setter.
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
await sublayer.SetOpacity(0.5);
```

## Labels on a sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:LabelsVisible#1 hash: 5c0b358ab44186fe -->

```csharp
// Turns on the labels the sublayer already defines.
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
await sublayer.SetLabelsVisible(true);
```

## Sublayer definition expression at construction

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:DefinitionExpression#2 hash: 395ac682ae61c65a -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    <Sublayer SublayerId="0" DefinitionExpression="STATE = 'Nebraska'" />
</MapImageLayer>
```

## Sublayer definition expression after load

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:DefinitionExpression#3 hash: b0f5ab39304b632e -->

```csharp
// ArcGIS assigns sublayer.definitionExpression directly; GeoBlazor's setter is asynchronous.
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
await sublayer.SetDefinitionExpression("STATE = 'Nebraska'");
```

## Sublayer title

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Title#1 hash: b266b26b99d6653a -->

```csharp
// The title starts as the map service's layer name; SetTitle replaces it, as a renamed legend entry would.
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
await sublayer.SetTitle("Radar");
```

## Sublayer labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:LabelingInfo#1 hash: 1c7d5330223215be -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    <Sublayer SublayerId="3" LabelsVisible="true">
        @* ArcGIS: labelingInfo: [{ labelExpression, labelPlacement, symbol, minScale, maxScale }]. *@
        <LabelClass LabelExpression="[name]"
                    LabelPlacement="LabelPlacement.AlwaysHorizontal"
                    MinScale="2400000"
                    MaxScale="73000">
            <TextSymbol Color="@(new MapColor(255, 255, 255, 0.7))"
                        HaloColor="@(new MapColor(0, 0, 0, 0.85))"
                        HaloSize="1">
                <MapFont Size="11" />
            </TextSymbol>
        </LabelClass>
    </Sublayer>
</MapImageLayer>
```

## Sublayer renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Renderer#1 hash: 3452af2d5593ac92 -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    <Sublayer SublayerId="0">
        <SimpleRenderer>
            <SimpleMarkerSymbol Color="@(new MapColor("black"))" Size="8" />
        </SimpleRenderer>
    </Sublayer>
</MapImageLayer>
```

## Sublayer popup template

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:PopupTemplate#1 hash: 9a7e3d3a2dc1e348 -->

```csharp
// Content takes a PopupTemplateContent, which converts from a string.
var sublayer = new Sublayer(sublayerId: 0)
{
    PopupTemplate = new PopupTemplate
    {
        Title = "{COUNTY}",
        Content = "{POP2007} people lived in this county in 2007"
    }
};
```

## Two dynamic sublayers over one service layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Source#1 hash: 638653d0f97aa00b -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    @* Both dynamic sublayers read map service layer 0, and each filters and styles it differently. *@
    <Sublayer SublayerId="10" DefinitionExpression="POP &lt; 100000">
        <DynamicMapLayer MapLayerId="0" />
        <SimpleRenderer>
            <SimpleMarkerSymbol Size="4" />
        </SimpleRenderer>
    </Sublayer>
    <Sublayer SublayerId="11" DefinitionExpression="POP &gt; 100001">
        <DynamicMapLayer MapLayerId="0" />
        <SimpleRenderer>
            <SimpleMarkerSymbol Size="12" />
        </SimpleRenderer>
    </Sublayer>
</MapImageLayer>
```

## Nested sublayers mark a dynamic data layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Sublayers#1 hash: 0a7bed32c744e5e1 -->

```csharp
// A dynamic data layer nests its own sublayers; a plain map service sublayer has none.
bool HasDynamicDataLayer(MapImageLayer layer) =>
    layer.Sublayers?.Any(sublayer => sublayer.Sublayers is { Count: > 0 }) == true;
```

## Create a feature layer from a sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#method:CreateFeatureLayer#1 hash: 4cc7b3b43cb6e162 -->

```csharp
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;

// ArcGIS: sublayer.createFeatureLayer().then(…). GeoBlazor awaits the same call.
FeatureLayer? featureLayer = await sublayer.CreateFeatureLayer();
```

## Field lookup on a sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:FieldsIndex#1 hash: 70748e80cc570c59 -->

```csharp
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
SublayerFieldsIndex fieldsIndex = (await sublayer.GetFieldsIndex())!;

// The lookup ignores case. ArcGIS returns the Field itself; GeoBlazor types the result as object.
Field? field = await fieldsIndex.Get("OBjecTID") as Field;

if (field is not null)
{
    Console.WriteLine($"fieldsIndex: {field.Name}");
}
```

## Field domain of a queried feature

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#parameter:GetFieldDomain.Options#1 hash: 1e5591eced4a18eb -->

```csharp
FeatureSet? results = await sublayer.QueryFeatures(query);
Graphic? firstFeature = results?.Features?.FirstOrDefault();

// The feature supplies the value when the field's domain is a range domain.
IDomainUnion? domain = await sublayer.GetFieldDomain("Height", firstFeature);

Console.WriteLine($"domain: {domain}");
```

## Sublayer scale ranges

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:MinScale#1 hash: c0729b62d7d70081 -->

```razor
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    @* Each sublayer shows only inside its own scale range. *@
    <Sublayer SublayerId="0" MinScale="5000000" MaxScale="24000" />
    <Sublayer SublayerId="1" MinScale="24000" MaxScale="100" />
</MapImageLayer>
```

## Sublayer scale ranges, narrower first

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:MaxScale#1 hash: a1e22fb057da8416 -->

```razor
@* minScale is the most zoomed-out view that still draws the sublayer, maxScale the most zoomed in. *@
<MapImageLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer">
    <Sublayer SublayerId="0" MinScale="5000000" MaxScale="24000" />
    <Sublayer SublayerId="1" MinScale="24000" MaxScale="100" />
</MapImageLayer>
```

## Query by the effective unique id fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:EffectiveUniqueIdFields#1 hash: ade56cef52537a43 -->

```csharp
await mapImageLayer.Load();

Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
Query query = (await sublayer.CreateQuery())!;

// The sublayer's effective unique id fields become the query's out fields.
query.OutFields = sublayer.EffectiveUniqueIdFields;

FeatureSet? results = await sublayer.QueryFeatures(query);
```

## Read a sublayer's first field

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Fields#1 hash: cbd7432b88e22514 -->

```csharp
// The first field of the first sublayer, as the layer loaded it from the service.
Field? firstField = mapImageLayer.Sublayers?.FirstOrDefault()?.Fields?.FirstOrDefault();

Console.WriteLine($"{firstField?.Name}: {firstField?.Alias} ({firstField?.Type})");
```

## Sublayer order by

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:OrderBy#1 hash: e03986f97fe743a7 -->

```csharp
// Features with larger population values draw on top of smaller ones.
await sublayer.SetOrderBy([new OrderByInfo(Field: "POP2024", Order: SortOrder.Descending)]);
```

## Sublayer capabilities

<!-- key: dymaptic.GeoBlazor.Components.Layers.Sublayer#property:Capabilities#1 hash: 13f5ecd949ce8a58 -->

```csharp
Sublayer sublayer = (await mapImageLayer.FindSublayerById(0))!;
SublayerCapabilities? capabilities = await sublayer.GetCapabilities();

// Attachments are enabled on the sublayer, so the app can offer them.
if (capabilities?.Data.SupportsAttachment == true)
{
    Console.WriteLine("Attachments are enabled on this sublayer.");
}
```
