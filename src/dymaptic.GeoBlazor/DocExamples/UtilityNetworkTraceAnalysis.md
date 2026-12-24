## Execute named trace configuration

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetworkTraceAnalysis#parameter:ExecuteNamedTraceConfiguration.Parameters#1 hash: f1ce768acb461110 -->

```csharp
var traceLocations = new[]
{
    new TraceLocation(
        Type: TraceLocationType.StartingPoint,
        GlobalId: "{699C9FDB-3B39-46DC-90D2-13553F3C6694}",
        PercentAlong: 0.05
    ),
    new TraceLocation(
        Type: TraceLocationType.Barrier,
        GlobalId: "{8E99EB07-3BA0-4D7D-A1C0-4D69F5487470}",
        PercentAlong: 0.7
    )
};

TraceResult? traceResult = await utilityNetworkTraceAnalysis.ExecuteNamedTraceConfiguration(
    namedTraceConfigurationGlobalId: "{E43E4D2C-E191-4547-AFB8-392860694392}",
    traceLocations: traceLocations
);
```

## Execute trace configuration

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetworkTraceAnalysis#parameter:ExecuteTraceConfiguration.Parameters#1 hash: 3bad725a384f60c3 -->

```csharp
var traceConfiguration = new UNTraceConfiguration(
    DomainNetworkName: "ElectricDistribution",
    TierName: "Medium Voltage Radial",
    SubnetworkName: "RMT001",
    ConditionBarriers:
    [
        new BarrierJSON(
            name: "Operational Device Status",
            @operator: OperatorType.Equal,
            value: "1",
            combineUsingOr: false,
            isSpecificValue: true
        )
    ],
    FunctionBarriers: null,
    Functions: null,
    OutputConditions: null,
    IgnoreBarriersAtStartingPoints: false,
    IncludeBarriers: false,
    ShortestPathNetworkAttributeName: null,
    TraversabilityScope: null,
    ValidateConsistency: false
);

TraceResult? traceResults = await utilityNetworkTraceAnalysis.ExecuteTraceConfiguration(
    traceConfiguration: traceConfiguration,
    traceType: TraceType.Subnetwork
);
```
