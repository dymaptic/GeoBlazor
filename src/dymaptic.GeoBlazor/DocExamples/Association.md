## Query the associations of network elements

<!-- key: dymaptic.GeoBlazor.Model.Association#class:Association#1 hash: f1b80af1f325cbfe -->

```csharp
// ArcGIS: queryAssociations(networkServiceUrl, params) from the rest module. GeoBlazor asks the
// UtilityNetwork component for the same associations.
UtilityNetwork utilityNetwork = new(layerUrl: networkServiceUrl, networkId: "WaterNetwork");

Association[]? associations = await utilityNetwork.QueryAssociations(new QueryAssociationsProperties
{
    Types = [AssociationType.Containment, AssociationType.Attachment, AssociationType.JunctionEdgeFromConnectivity]
});

// The first association carries the from/to network elements and its geometry.
Association? first = associations?.FirstOrDefault();
```

## A starting location part way along a line feature

<!-- key: dymaptic.GeoBlazor.Model.Association#property:PercentAlong#1 hash: 133175f9477d99f3 -->

```csharp
// A returned Association reports where its start sits on the line feature as a fraction of the feature's
// length: 0.5 is the middle edge, 0.1 the first edge. GeoBlazor exposes the same value.
Association association = new() { PercentAlong = 0.5 };
```
