## Query a sublayer with modified parameters

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryFeatures.Options#3 hash: 0a414bfa659ef31d -->

```csharp
// sublayer is one KnowledgeGraphSublayer taken from a loaded KnowledgeGraphLayer's Layers list.
// ArcGIS returns the query from sublayer.createQuery(); GeoBlazor awaits it.
Query query = (await sublayer.CreateQuery())!;

// A region of interest narrows what the query can return.
// The Extent constructor takes (xmax, xmin, ymax, ymin), so the initializer form is easier to read.
query.Geometry = new Extent { Xmin = -117.5, Ymin = 33.5, Xmax = -116.5, Ymax = 34.5 };

// Add to the sublayer's own definition expression rather than replacing it.
query.Where = $"{query.Where} AND TYPE = 'Extreme'";

FeatureSet? results = await sublayer.QueryFeatures(query);
```

## Feature count for a query

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryFeatureCount.Options#2 hash: 152c41f53ae8c6c0 -->

```csharp
// sublayer is the first sublayer of a loaded KnowledgeGraphLayer.
int? count = await sublayer.QueryFeatureCount(new Query(Where: "region = 'Southern California'"));
```

## Feature count with no query

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryFeatureCount.Options#1 hash: 1d312ddbb13934bd -->

```csharp
// No arguments counts every feature the sublayer's own configuration, including its definition
// expression, lets through.
int? total = await sublayer.QueryFeatureCount();
```

## Extent with no query

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryExtent.Options#1 hash: 2f2c3c90ecbaf2b3 -->

```csharp
// ArcGIS returns { extent, count }; GeoBlazor's ExtentQueryResult carries both.
ExtentQueryResult? result = await sublayer.QueryExtent();

if (result?.Extent is not null)
{
    // view is the MapView or SceneView that hosts the layer.
    await view.GoTo(result.Extent);
}
```

## Definition expression on the sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#property:DefinitionExpression#1 hash: 3aaa1f470d151ef7 -->

```csharp
// ArcGIS: knowledgeGraphLayer.layers.items[0].definitionExpression = "employee_count > 50".
// GeoBlazor pushes the change to the view for you.
await sublayer.SetDefinitionExpression("employee_count > 50");
```

## Simple renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#property:Renderer#1 hash: 4545503cf73c5411 -->

```csharp
// ArcGIS autocasts { type: "simple", symbol: { type: "simple-marker", … } }.
// GeoBlazor builds the same renderer from typed symbols.
await sublayer.SetRenderer(new SimpleRenderer(
    symbol: new SimpleMarkerSymbol(
        outline: new Outline(color: new MapColor("white"), width: 0.5),
        color: new MapColor("black"),
        size: new Dimension(6))));
```

## Form template

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#property:FormTemplate#1 hash: 4b344924be79ab1a -->

```csharp
await sublayer.SetFormTemplate(new FormTemplate(
    title: "Emergency information",
    description: "In case of emergency, update any additional information needed",
    elements:
    [
        new FieldElement(
            fieldName: "firstname",
            label: "First name",
            description: "First name of emergency contact"),
        new FieldElement(
            fieldName: "lastname",
            label: "Last name",
            description: "Last name of emergency contact")
    ]));

// The sample then hands the layer to a FeatureForm bound to an HTML div. GeoBlazor has no
// container-bound form: FeatureFormWidget takes a FormTemplate and a Graphic instead.
```

## Query all features

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryFeatures.Options#1 hash: 84ff59b9f162d108 -->

```csharp
// No arguments queries for every feature the sublayer's configuration allows.
FeatureSet? results = await sublayer.QueryFeatures();
```

## Query attributes only

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryFeatures.Options#4 hash: 89282aa846c67c35 -->

```csharp
// Geometry is dropped and only the named columns come back.
Query query = new(
    Where: "1=1",
    ReturnGeometry: false,
    OutFields: ["State_Name", "City_Name", "pop2010"]);

FeatureSet? results = await sublayer.QueryFeatures(query);
```

## Labeling info

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#property:LabelingInfo#1 hash: 91b8ad829d817b62 -->

```csharp
// ArcGIS assigns an array to labelingInfo; GeoBlazor pushes the same list through SetLabelingInfo.
await sublayer.SetLabelingInfo(
[
    new LabelClass(
        labelExpressionInfo: new LabelExpressionInfo("$feature.NAME"),
        symbol: new TextSymbol(
            color: new MapColor("black"),
            haloColor: new MapColor("white"),
            haloSize: new Dimension(1)))
]);
```

## Popup template on every sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#class:KnowledgeGraphSublayer#1 hash: 93b19b00733c283b -->

```csharp
var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer");

await kgLayer.Load();

// ArcGIS: knowledgeGraphLayer.layers.items.forEach(…). GeoBlazor fills Layers when the layer loads.
foreach (KnowledgeGraphSublayer kgSublayer in kgLayer.Layers ?? [])
{
    await kgSublayer.SetPopupTemplate(new PopupTemplate
    {
        Title = "{common_name}",
        Content = "Scientific Name: {name}"
    });
}
```

## Query capabilities

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#property:Capabilities#1 hash: 99042dc617ddbd59 -->

```csharp
// ArcGIS reads capabilities.query.maxRecordCount inside layer.when(); GeoBlazor awaits the load.
await sublayer.Load();

Console.WriteLine($"Maximum number of records: {sublayer.Capabilities?.Query?.MaxRecordCount}");
```

## Object ids with no query

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryObjectIds.Options#1 hash: a2ae3b0348a2dc33 -->

```csharp
// No arguments returns the object ids of every feature the sublayer's configuration allows.
ObjectId[]? ids = await sublayer.QueryObjectIds();
```

## Extent for a query

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryExtent.Options#2 hash: b9a0c3b6ea8ad53f -->

```csharp
ExtentQueryResult? result = await sublayer.QueryExtent(new Query(Where: "region = 'Southern California'"));

if (result?.Extent is not null)
{
    await view.GoTo(result.Extent);
}
```

## Field domain for a feature

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:GetFieldDomain.Options#1 hash: d07d7ac5e1b0b75b -->

```csharp
FeatureSet? results = await sublayer.QueryFeatures();

// ArcGIS passes { feature: … } as an options object; GeoBlazor takes the feature as an argument.
Graphic? feature = results?.Features?.FirstOrDefault();

if (feature is not null)
{
    IDomainUnion? domain = await sublayer.GetFieldDomain("Height", feature);
}
```

## Query with an output spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryFeatures.Options#2 hash: d3d59f98b6f98a06 -->

```csharp
// ArcGIS autocasts { wkid: 102100 }; GeoBlazor constructs the SpatialReference.
Query query = new(Where: "STATE_NAME = 'Washington'")
{
    OutSpatialReference = new SpatialReference(102100),
    ReturnGeometry = true,
    OutFields = ["CITY_NAME"]
};

FeatureSet? results = await sublayer.QueryFeatures(query);
```

## Object ids for a query

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphSublayer#parameter:QueryObjectIds.Options#2 hash: e57774e91eccc605 -->

```csharp
ObjectId[]? ids = await sublayer.QueryObjectIds(new Query(Where: "region = 'Southern California'"));
```
