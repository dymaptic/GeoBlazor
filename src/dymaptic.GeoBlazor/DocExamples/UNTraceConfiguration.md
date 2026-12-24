## Trace configuration

<!-- key: dymaptic.GeoBlazor.Model.UNTraceConfiguration#class:UNTraceConfiguration#1 hash: a2de9343a3d8d079 -->

```csharp
// ArcGIS: new UNTraceConfiguration({ … }). GeoBlazor: the arguments ArcGIS requires are constructor
// parameters, so they are passed by name; the rest are optional.
var traceConfiguration = new UNTraceConfiguration(
    ConditionBarriers:
    [
        // ArcGIS also names a barrier type of "networkAttribute"; the record leaves the type implicit.
        // The value is a string here rather than a number.
        new BarrierJSON
        {
            Name = "E:Device Status",
            Operator = OperatorType.Equal,
            Value = "1",
            CombineUsingOr = false,
            IsSpecificValue = true
        }
    ],
    FunctionBarriers: null,
    Functions: null,
    OutputConditions: null,
    IgnoreBarriersAtStartingPoints: null,
    IncludeBarriers: null,
    ShortestPathNetworkAttributeName: null,
    TraversabilityScope: TraceConfigurationScope.JunctionsAndEdges,
    ValidateConsistency: true,
    DomainNetworkName: "Electric",
    TierName: "Electric Distribution",
    SubnetworkName: "RMT003",
    IncludeContainers: true);
```
