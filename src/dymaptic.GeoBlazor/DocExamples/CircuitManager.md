## Get the circuit manager for a telecom domain network

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#class:CircuitManager#1 hash: 5ab324947ea2c4cc -->

```csharp
var utilityNetwork = new UtilityNetwork("https://host.com/arcgis/rest/services/Test/FeatureServer/0");

// ArcGIS: utilityNetwork.load(), then pick the telecom domain network out of dataElement.domainNetworks.
// GeoBlazor exposes the domain network names directly and hands one to GetCircuitManager.
IReadOnlyList<string>? domainNetworkNames = await utilityNetwork.GetDomainNetworkNames();

CircuitManager? circuitManager = await utilityNetwork.GetCircuitManager(domainNetworkNames![0]);
```

## Rename a circuit

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:Alter.Circuit#1 hash: 22dc596044b3b7a4 -->

```csharp
Circuit[]? circuits = await circuitManager.QueryCircuits(
    new QueryCircuitByNamesProperties(["FIRSTCIRCUIT"], CircuitHierarchy.None, null));

Circuit circuit = circuits![0];

// ArcGIS: circuits[0].name = "NewCircuitName". SetName also pushes the change to the JavaScript
// circuit, which Alter then writes back to the service.
await circuit.SetName("NewCircuitName");
await circuitManager.Alter(circuit);
```

## Create an unsectioned circuit with attributes

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:Create.Circuit#1 hash: 5ed644eb97767e8e -->

```csharp
var startLocation = new CircuitLocation(
    sourceId: 20,
    globalId: "{8A1B5A33-3EBA-42CC-9085-31B22DAFE5DC}",
    firstUnit: 1,
    lastUnit: 1);

var stopLocation = new CircuitLocation(
    sourceId: 20,
    globalId: "{F081B917-499E-43FC-AEC9-7C1B313BF128}",
    firstUnit: 1,
    lastUnit: 1);

// ArcGIS keeps attributes as loose values of any type. GeoBlazor types them as a string-to-string
// dictionary, so numbers and timestamps are written as text.
var circuit = new Circuit
{
    Name = "FIRSTCIRCUIT",
    CircuitType = CircuitType.Physical,
    StartLocation = startLocation,
    StopLocation = stopLocation,
    Attributes = new Dictionary<string, string>
    {
        ["attributeOne"] = "1",
        ["attributeTwo"] = "Two"
    }
};

await circuitManager.Create(circuit);
```

## Create a sectioned circuit

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:Create.Circuit#2 hash: fecc7da121b10c36 -->

```csharp
var sectionOne = new CircuitSection(
    sectionId: 1,
    sectionType: CircuitType.Physical,
    startLocation: new CircuitLocation(
        sourceId: 20, globalId: "{6B0A0E4E-80EF-4688-B463-253063A5B4B2}", firstUnit: 1, lastUnit: 4),
    stopLocation: new CircuitLocation(
        sourceId: 20, globalId: "{3A557124-4243-4615-96DF-51991E6B9766}", firstUnit: 1, lastUnit: 4));

var sectionTwo = new CircuitSection(
    sectionId: 2,
    sectionType: CircuitType.Physical,
    subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE2"));

var sectionThree = new CircuitSection(
    sectionId: 3,
    sectionType: CircuitType.Physical,
    startLocation: new CircuitLocation(
        sourceId: 20, globalId: "{7C874691-D659-4311-B19C-D33027B6F48A}", firstUnit: 1, lastUnit: 4),
    stopLocation: new CircuitLocation(
        sourceId: 20, globalId: "{BF34887C-359E-4E00-A695-8D92BF41FE37}", firstUnit: 1, lastUnit: 4));

var sectionFour = new CircuitSection(
    sectionId: 4,
    sectionType: CircuitType.Physical,
    startLocation: new CircuitLocation(
        sourceId: 20, globalId: "{E4ECA4B4-F9F7-4AB2-B2FD-6CDAB1A9506B}", firstUnit: 1, lastUnit: 4),
    stopLocation: new CircuitLocation(
        sourceId: 20, globalId: "{18DE7259-FDC6-4788-B13B-3F6210CCCB56}", firstUnit: 1, lastUnit: 4));

// ArcGIS builds a Map of section to child sections. GeoBlazor takes the same graph as a dictionary.
var sectionedCircuit = new Circuit
{
    Name = "CIRCUIT - 1749681983401",
    CircuitType = CircuitType.Physical,
    Sections = new Dictionary<CircuitSection, IReadOnlyList<CircuitSection>>
    {
        [sectionOne] = [sectionTwo, sectionThree],
        [sectionTwo] = [sectionFour],
        [sectionThree] = [sectionFour],
        [sectionFour] = []
    }
};

await circuitManager.Create(sectionedCircuit);
```

## Delete circuits by name

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:Delete.CircuitNames#1 hash: 1c8072dfa3ca3eaa -->

```csharp
// ArcGIS: circuitManager.delete(["FIRSTCIRCUIT"]).
await circuitManager.Delete(["FIRSTCIRCUIT"]);
```

## Export circuits

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:Export.Props#1 hash: b274573eea9379ae -->

```csharp
var props = new CircuitExportProperties
{
    CircuitNames = ["FIRSTCIRCUIT"],
    ExportAcknowledgement = true,
    // ArcGIS names the result type here with type: "features". Features is the default result type,
    // so GeoBlazor needs no equivalent field.
    ResultTypes =
    [
        new ExportCircuitsResultType
        {
            IncludeGeometry = true,
            IncludeDomainDescriptions = true,
            NetworkAttributeNames = ["Asset group", "Asset type"],
            DiagramTemplateName = "",
            ResultTypeFields =
            [
                new Dictionary<string, string> { ["networkSourceId"] = "20", ["fieldName"] = "FIRSTUNIT" },
                new Dictionary<string, string> { ["networkSourceId"] = "20", ["fieldName"] = "LASTUNIT" }
            ]
        }
    ]
};

CircuitExportResult[]? results = await circuitManager.Export(props);
```

## Query circuit names by location

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:QueryCircuitNames.Query#1 hash: 4689d0b0e5a1c6c7 -->

```csharp
// ArcGIS: queryCircuitNames({ locations: […], locationType: "all" }). The GeoBlazor query record
// also carries the required hierarchy and status filters.
var props = new QueryCircuitByLocationsProperties(
    Locations:
    [
        new CircuitLocation(
            sourceId: 20,
            globalId: "{8A1B5A33-3EBA-42CC-9085-31B22DAFE5DC}",
            firstUnit: 1,
            lastUnit: 1)
    ],
    Hierarchy: CircuitHierarchy.None,
    Status: null,
    LocationType: QueryLocationType.All);

string[]? circuitNames = await circuitManager.QueryCircuitNames(props);
```

## Query circuit names by global id

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:QueryCircuitNames.Query#2 hash: 13ba7cb715588378 -->

```csharp
var props = new QueryCircuitByIdsProperties(
    GlobalIds: ["{8A1B5A33-3EBA-42CC-9085-31B22DAFE5DC}"],
    Hierarchy: CircuitHierarchy.None,
    Status: null);

string[]? circuitNames = await circuitManager.QueryCircuitNames(props);
```

## Query circuits by location

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:QueryCircuits.Query#1 hash: 886fa48ab7940eb1 -->

```csharp
// ArcGIS: queryCircuits({ hierarchy: "consumers-and-providers", locations: […] }).
var props = new QueryCircuitByLocationsProperties(
    Locations:
    [
        new CircuitLocation(
            firstUnit: 1,
            globalId: "{B8E64696-E9C5-4349-ADC8-E72BBF2797D1}",
            lastUnit: 1,
            sourceId: 20)
    ],
    Hierarchy: CircuitHierarchy.ConsumersAndProviders,
    Status: null);

Circuit[]? circuits = await circuitManager.QueryCircuits(props);
```

## Query circuits by name

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:QueryCircuits.Query#2 hash: c3c60d754f12b7cd -->

```csharp
// ArcGIS: queryCircuits({ names: ["MULTISECTIONCIRCUIT"] }).
var props = new QueryCircuitByNamesProperties(["MULTISECTIONCIRCUIT"], CircuitHierarchy.None, null);

Circuit[]? circuits = await circuitManager.QueryCircuits(props);
```

## Query circuits by global id

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:QueryCircuits.Query#3 hash: 05c524397374b35a -->

```csharp
// ArcGIS: queryCircuits({ globalIds: […] }).
var props = new QueryCircuitByIdsProperties(
    GlobalIds: ["{8A1B5A33-3EBA-42CC-9085-31B22DAFE5DC}"],
    Hierarchy: CircuitHierarchy.None,
    Status: null);

Circuit[]? circuits = await circuitManager.QueryCircuits(props);
```

## Submit an export job and wait for it

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:SubmitExportJob.Options#1 hash: 52ebcf70cedb398d -->

```csharp
var props = new CircuitExportProperties
{
    CircuitNames = ["MULTISECTIONCIRCUIT"],
    ExportAcknowledgement = true
};

// ArcGIS: circuitManager.submitExportJob(props) then exportJob.waitForJobCompletion().
CircuitExportJobInfo? exportJob = await circuitManager.SubmitExportJob(props);

await exportJob!.WaitForJobCompletion();
```

## Submit a verify job

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:SubmitVerifyJob.Options#1 hash: e2ca2f8f425c9131 -->

```csharp
var props = new CircuitVerifyProperties
{
    CircuitNames = ["FIRSTCIRCUIT"],
    ForceVerify = true,
    SynthesizeGeometries = true
};

CircuitVerifyJobInfo? verifyJob = await circuitManager.SubmitVerifyJob(props);
```

## Verify circuits and read the results

<!-- key: dymaptic.GeoBlazor.Components.CircuitManager#parameter:Verify.Props#1 hash: f75d6aa6c69d0b47 -->

```csharp
// ArcGIS passes outSpatialReference as { wkid: 4326 }. GeoBlazor types that field as a string, so
// it is left unset here and the geometries come back in the service's own spatial reference.
var props = new CircuitVerifyProperties
{
    CircuitNames = ["FIRSTCIRCUIT"],
    ForceVerify = true,
    SynthesizeGeometries = true
};

CircuitVerifyResult[]? results = await circuitManager.Verify(props);
```
