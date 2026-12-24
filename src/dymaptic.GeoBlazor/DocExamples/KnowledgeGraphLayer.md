## Knowledge graph layer from a service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#class:KnowledgeGraphLayer#1 hash: dcf22a00aa0eca2f -->

```razor
@* ArcGIS awaits $arcgis.import, builds the layer, then adds it to the map once it loads.
   GeoBlazor renders the layer as a child of Map and handles the load. *@
<MapView Longitude="-117.1957" Latitude="34.0561" Zoom="12">
    <Map>
        <KnowledgeGraphLayer Url="https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer" />
    </Map>
</MapView>
```

## Build an inclusion list

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#property:InclusionModeDefinition#1 hash: fb0b89aa647d603a -->

```csharp
// ArcGIS builds two Maps keyed by id and by type name. GeoBlazor's dictionaries take the same keys.
var inclusion = new InclusionModeDefinition(
    generateAllSublayers: false, // only the named types below get a sublayer
    namedTypeDefinitions: new Dictionary<string, LayerInclusionDefinition>
    {
        ["Observation"] = new LayerInclusionDefinition(
            useAllData: false, // only the members listed below, not the whole type
            members: new Dictionary<string, KnowledgeGraphLayerInclusionMemberDefinition>
            {
                ["{1A4W8G4-W52G-W89G-1W5G-J1R4S8H52H4S}"] =
                    new KnowledgeGraphLayerInclusionMemberDefinition(
                        "{1A4W8G4-W52G-W89G-1W5G-J1R4S8H52H4S}")
            })
    });

var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer",
    inclusionModeDefinition: inclusion);
```

## Inclusion mode variants

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#property:InclusionModeDefinition#2 hash: 5d3aba92d042ebb9 -->

```csharp
// Variant 1: only "supplier" gets a sublayer, and that sublayer holds exactly one entity.
var oneMember = new InclusionModeDefinition(
    generateAllSublayers: false,
    namedTypeDefinitions: new Dictionary<string, LayerInclusionDefinition>
    {
        ["supplier"] = new LayerInclusionDefinition(
            useAllData: false,
            members: new Dictionary<string, KnowledgeGraphLayerInclusionMemberDefinition>
            {
                ["{1A4W8G4-W52G-W89G-1W5G-J1R4S8H52H4S}"] =
                    new KnowledgeGraphLayerInclusionMemberDefinition(
                        "{1A4W8G4-W52G-W89G-1W5G-J1R4S8H52H4S}")
            })
    });

// Variant 2: every named type gets a sublayer, but only Observation holds data, and it holds all of it.
// The sample's other two variants turn the same two knobs: useAllData for the type that holds everything,
// members for the types that do not.
var allSublayers = new InclusionModeDefinition(
    generateAllSublayers: true,
    namedTypeDefinitions: new Dictionary<string, LayerInclusionDefinition>
    {
        ["Observation"] = new LayerInclusionDefinition(useAllData: true)
    });
```

## Records to add

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#parameter:AddRecords.Records#1 hash: 82e187c699bfb485 -->

```csharp
// kgLayer is the loaded KnowledgeGraphLayer that owns the inclusion list.
// ArcGIS passes an array of { id, typeName } objects; GeoBlazor's IdTypePair is the same pair.
// The sample collects those ids from KnowledgeGraphService.executeQuery, which GeoBlazor does not surface,
// so the id is given literally here.
await kgLayer.AddRecords(
[
    new IdTypePair("{001899F8-6A59-462A-8507-DD65D690AD48}", "Observation")
]);
```

## Records to remove

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#parameter:RemoveRecords.Records#1 hash: 9507a2b4e61848d2 -->

```csharp
// kgLayer is the loaded KnowledgeGraphLayer that owns the inclusion list. A record only leaves the
// layer when the inclusion mode definition named it as a member, so the sample's inclusion list
// has to exist first.
IdTypePair[]? removed = await kgLayer.RemoveRecords(
[
    new IdTypePair("{001899F8-6A59-462A-8507-DD65D690AD48}", "Observation")
]);
```

## Reach the sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#property:Layers#1 hash: 4ca04abf892b24f3 -->

```csharp
var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer");

await kgLayer.Load();

// ArcGIS: KnowledgeGraphLayer.layers.items.forEach(…). GeoBlazor fills Layers when the layer loads,
// and the setter is protected, so a sublayer is changed through its Set* methods.
foreach (KnowledgeGraphSublayer sublayer in kgLayer.Layers ?? [])
{
    await sublayer.SetPopupTemplate(new PopupTemplate
    {
        Title = "{common_name}",
        Content = "Scientific Name: {name}"
    });
}
```

## Renderers per sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#class:KnowledgeGraphLayer#3 hash: 1582814c32989a4f -->

```csharp
var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer");

await kgLayer.Load();

// ArcGIS runs kgLayer.load().then(() => layers.items.forEach(…)).
// GeoBlazor awaits the load, then reads the same sublayers from Layers.
foreach (KnowledgeGraphSublayer sublayer in kgLayer.Layers ?? [])
{
    Renderer renderer = sublayer.Title switch
    {
        "Observation" => new SimpleRenderer(symbol: Marker("yellow")),
        "User" => new SimpleRenderer(symbol: Marker("purple")),
        "Species" => new UniqueValueRenderer(
            field: "common_name",
            defaultSymbol: new SimpleFillSymbol(),
            uniqueValueInfos:
            [
                new UniqueValueInfo(Value: "Yellow-banded Bumble Bee",
                    Symbol: new SimpleFillSymbol(color: new MapColor("blue"))),
                new UniqueValueInfo(Value: "Two-spotted Bumble Bee",
                    Symbol: new SimpleFillSymbol(color: new MapColor("green"))),
                new UniqueValueInfo(Value: "Buff-tailed Bumble Bee",
                    Symbol: new SimpleFillSymbol(color: new MapColor("orange")))
            ]),
        _ => new SimpleRenderer(symbol: Marker("white"))
    };

    await sublayer.SetRenderer(renderer);
}

// The 6 point marker with a thin white outline that every point renderer in the sample shares.
static SimpleMarkerSymbol Marker(string color) =>
    new(outline: new Outline(color: new MapColor("white"), width: 0.5),
        color: new MapColor(color), size: new Dimension(6));
```

## Popup template per sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#class:KnowledgeGraphLayer#5 hash: 4e77e187d6fbf481 -->

```csharp
var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer");

await kgLayer.Load();

// A plain string is the text arm of PopupTemplate.Content; several text blocks need the Content wrapper.
foreach (KnowledgeGraphSublayer sublayer in kgLayer.Layers ?? [])
{
    await sublayer.SetPopupTemplate(sublayer.Title switch
    {
        "Observation" => new PopupTemplate
        {
            Title = "{species_guess}",
            Content = new Content[]
            {
                new TextContent("Quality: {quality_grade}"),
                new TextContent("Place guess: {place_guess}")
            }
        },
        "User" => new PopupTemplate { Title = "{name}", Content = "Observation count: {observation_count}" },
        "Species" => new PopupTemplate { Title = "{common_name}", Content = "Scientific Name: {name}" },
        _ => new PopupTemplate { Title = "{globalid}" }
    });
}
```

## Label every sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#class:KnowledgeGraphLayer#4 hash: d82708aaa416023a -->

```csharp
var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer");

await kgLayer.Load();

// Each sublayer labels its points with its own named type.
foreach (KnowledgeGraphSublayer sublayer in kgLayer.Layers ?? [])
{
    await sublayer.SetLabelingInfo(
    [
        new LabelClass(
            labelExpression: sublayer.ObjectType?.Name,
            symbol: new TextSymbol(
                color: new MapColor(255, 255, 255, 0.7),
                haloColor: new MapColor(0, 0, 0, 0.85),
                haloSize: new Dimension(1),
                font: new MapFont(size: new Dimension(11))))
    ]);

    await sublayer.SetLabelsVisible(true);
}
```

## Query every sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.KnowledgeGraphLayer#class:KnowledgeGraphLayer#2 hash: ae5fd1b1b0097fcf -->

```csharp
var kgLayer = new KnowledgeGraphLayer(
    url: "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SupplyChain/KnowledgeGraphServer");

await kgLayer.Load();

// ArcGIS hands queryFeatures a where string; GeoBlazor takes a Query.
foreach (KnowledgeGraphSublayer sublayer in kgLayer.Layers ?? [])
{
    FeatureSet? results = await sublayer.QueryFeatures(new Query(Where: "name = 'Supplier 5'"));

    Console.WriteLine(results?.Features?.Count ?? 0);
}
```
