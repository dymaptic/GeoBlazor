## Get unit identifier manager from utility network

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#class:UnitIdentifierManager#1 hash: cd87e0f5ab6e0e88 -->

```csharp
// ArcGIS: utilityNetwork.load() then getUnitIdentifierManager(). GeoBlazor: Load then GetUnitIdentifierManager.
var utilityNetwork = new UtilityNetwork("https://host.com/arcgis/rest/services/Test/FeatureServer/0");
await utilityNetwork.Load();
var unitIdentifierManager = await utilityNetwork.GetUnitIdentifierManager();
```

## Combine network elements

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#parameter:GenerateCombineNetworkElements.NetworkElements#1 hash: d8400f67da93689a -->

```csharp
var networkElementA = new NetworkElement(
    globalId: "{6CE34136-EC3A-40D7-80BF-E1D9BE33812A}",
    networkSourceId: 20
);

var networkElementB = new NetworkElement(
    globalId: "{74100804-E229-49b8-8CDC-9B5D3EF03EDA}",
    networkSourceId: 20
);

var networkElementC = new NetworkElement(
    globalId: "{39B856DC-AFE4-4c02-B433-A9361ACD91CF}",
    networkSourceId: 20
);

// Combine three network elements into one.
ServiceEdits? serviceEdits = await unitIdentifierManager.GenerateCombineNetworkElements(
    [networkElementA, networkElementB, networkElementC]
);

await featureService.ApplyEdits([serviceEdits]);
```

## Divide network element

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#parameter:GenerateDivideNetworkElements.NumUnits#1 hash: d19a6ed597b610c3 -->

```csharp
var networkElement = new NetworkElement(
    globalId: "{6CE34136-EC3A-40D7-80BF-E1D9BE33812A}",
    networkSourceId: 20
);

// Divide one network element into three units (2, 3, and 4 long).
ServiceEdits? serviceEdits = await unitIdentifierManager.GenerateDivideNetworkElements(
    networkElement,
    [2, 3, 4]
);

await featureService.ApplyEdits([serviceEdits]);
```

## Query containers

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#parameter:Query.Containers#1 hash: 8808dcc12ebe4106 -->

```csharp
var containers = new[]
{
    new UnitIdentifier(sourceId: 16, globalId: "{25B5F11B-70A2-4A61-9284-F0CE4C1E2111}")
};

UnitQueryResult[]? results = await unitIdentifierManager.Query(containers);
```

## Reserve units

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#parameter:Reserve.LastUnit#1 hash: da646a6839a1b663 -->

```csharp
var container = new UnitIdentifier(
    sourceId: 16,
    globalId: "{25B5F11B-70A2-4A61-9284-F0CE4C1E2111}"
);

// Reserve units 2 through 5 in the container.
await unitIdentifierManager.Reserve(container, firstUnit: 2, lastUnit: 5);
```

## Reset containers

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#parameter:Reset.Containers#1 hash: 18c2306aec4a5b1e -->

```csharp
var containers = new[]
{
    new UnitIdentifier(sourceId: 16, globalId: "{25B5F11B-70A2-4A61-9284-F0CE4C1E2111}")
};

// Reset the unit assignments in the containers.
await unitIdentifierManager.Reset(containers);
```

## Resize content

<!-- key: dymaptic.GeoBlazor.Components.UnitIdentifierManager#parameter:Resize.LastUnit#1 hash: 7d6b96b0d5a50b8c -->

```csharp
var content = new UnitIdentifier(
    sourceId: 16,
    globalId: "{25B5F11B-70A2-4A61-9284-F0CE4C1E2111}"
);

// Resize the content to end at unit 8.
await unitIdentifierManager.Resize(content, lastUnit: 8);
```
