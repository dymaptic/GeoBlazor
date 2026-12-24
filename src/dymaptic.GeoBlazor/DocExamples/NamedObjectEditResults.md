## Edit result for a named object

<!-- key: dymaptic.GeoBlazor.Components.NamedObjectEditResults#class:NamedObjectEditResults#1 hash: 36ce962a8c29642b -->

```csharp
// The shape ArcGIS returns for an entity or relationship that was added, updated or deleted.
var result = new NamedObjectEditResults(
    namedObjectEditResultsId: "{2WS8F4SA-41F1-S1E8-8412-F2G5S4D8GE1S}",
    error: new Error(Name: "error", Message: "", Details: new object()));

string? id = result.NamedObjectEditResultsId;
Error? error = result.Error;
```
