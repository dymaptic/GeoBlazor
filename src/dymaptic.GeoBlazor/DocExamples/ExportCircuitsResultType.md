## Export circuits to a file

<!-- key: dymaptic.GeoBlazor.Components.ExportCircuitsResultType#class:ExportCircuitsResultType#1 hash: 0c7a4a5e43130b96 -->

```csharp
// ArcGIS: circuitManager.export({ circuitNames, exportAcknowledgement, resultTypes }).
// GeoBlazor: CircuitExportProperties carries the same values, and Export takes them.
// ArcGIS also sets resultTypes[].type ("features"); ExportCircuitsResultType has no type property.
var props = new CircuitExportProperties(
    CircuitNames: ["TESTCIRCUIT"],
    ExportAcknowledgement: false,
    ResultTypes:
    [
        new ExportCircuitsResultType(
            diagramTemplateName: "",
            includeDomainDescriptions: true,
            includeGeometry: true,
            networkAttributeNames: ["Asset group", "Asset type"],
            resultTypeFields:
            [
                new Dictionary<string, string> { ["networkSourceId"] = "20", ["fieldName"] = "FIRSTUNIT" },
                new Dictionary<string, string> { ["networkSourceId"] = "20", ["fieldName"] = "LASTUNIT" }
            ])
    ]);

CircuitExportResult[]? results = await circuitManager.Export(props);
```
