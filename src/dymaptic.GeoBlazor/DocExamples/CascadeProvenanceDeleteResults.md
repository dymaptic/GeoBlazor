## Provenance delete result

<!-- key: dymaptic.GeoBlazor.Components.CascadeProvenanceDeleteResults#class:CascadeProvenanceDeleteResults#1 hash: 4ecec22830610d36 -->

```csharp
// ArcGIS writes the result as a plain object with an errorCode/errorMessage pair. GeoBlazor names
// the id property after the type and types the error as Model.Error, whose members are
// Name, Message and Details rather than errorCode and errorMessage.
var result = new CascadeProvenanceDeleteResults
{
    CascadeProvenanceDeleteResultsId = "{2WS8F4SA-41F1-S1E8-8412-F2G5S4D8GE1S}"
};
```
