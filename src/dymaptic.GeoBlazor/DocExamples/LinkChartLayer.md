## Link chart layer from a knowledge graph service

<!-- key: dymaptic.GeoBlazor.Components.Layers.LinkChartLayer#class:LinkChartLayer#1 hash: 219ee73a60ca54c4 -->

```csharp
// ArcGIS loads a link chart layer and hands it to a WebLinkChart; GeoBlazor builds the same pair, and a
// LinkChartView renders the chart on the page.
var linkChartLayer = new LinkChartLayer
{
    Title = "link chart layer",
    Url = "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SmallBumbleBees/KnowledgeGraphServer"
};

var linkChart = new WebLinkChart { Layers = [linkChartLayer] };
```

## Include named records only

<!-- key: dymaptic.GeoBlazor.Components.Layers.LinkChartLayer#property:InitializationInclusionModeDefinition#1 hash: 33e8d8fa2693ce12 -->

```csharp
// ArcGIS builds nested Maps of type name to inclusion definition; GeoBlazor uses dictionaries with the
// same keys. Records are named by the id of each member.
var observationMembers = new Dictionary<string, KnowledgeGraphLayerInclusionMemberDefinition>
{
    ["{1A4W8G4-W52G-W89G-1W5G-J1R4S8H52H4S}"] = new KnowledgeGraphLayerInclusionMemberDefinition
    {
        KnowledgeGraphLayerInclusionMemberDefinitionId = "{1A4W8G4-W52G-W89G-1W5G-J1R4S8H52H4S}"
    }
};

var layer = new LinkChartLayer
{
    Url = "https://sampleserver7.arcgisonline.com/arcgis/rest/services/Hosted/SmallBumbleBees/KnowledgeGraphServer",
    InitializationInclusionModeDefinition = new InclusionModeDefinition
    {
        // False creates sublayers only for the named types listed below.
        GenerateAllSublayers = false,
        NamedTypeDefinitions = new Dictionary<string, LayerInclusionDefinition>
        {
            ["Observation"] = new LayerInclusionDefinition
            {
                UseAllData = false,
                Members = observationMembers
            }
        }
    }
};
```

## Include every record of one named type

<!-- key: dymaptic.GeoBlazor.Components.Layers.LinkChartLayer#property:InitializationInclusionModeDefinition#2 hash: ef22d8d6082d8cb3 -->

```csharp
// True creates a sublayer for every named type in the graph, but only the types listed below hold data.
// UseAllData takes every record of the type as it exists when the layer is created.
var inclusion = new InclusionModeDefinition
{
    GenerateAllSublayers = true,
    NamedTypeDefinitions = new Dictionary<string, LayerInclusionDefinition>
    {
        ["Observation"] = new LayerInclusionDefinition { UseAllData = true }
    }
};

layer.InitializationInclusionModeDefinition = inclusion;
```
