## The network elements along a line feature

<!-- key: dymaptic.GeoBlazor.Components.NetworkElement#class:NetworkElement#1 hash: 8fbffb5bf7179590 -->

```csharp
// The ArcGIS sample is a diagram: a line feature whose ends F and T meet junction H through
// junctions X1 and X2. Each connection between two junctions is one edge network element.
var fromToX1 = new NetworkElement(objectId: new ObjectId(100), positionFrom: 0, positionTo: 0.33);
var x1ToX2 = new NetworkElement(objectId: new ObjectId(100), positionFrom: 0.33, positionTo: 0.66);
var x2ToT = new NetworkElement(objectId: new ObjectId(100), positionFrom: 0.66, positionTo: 1);
```

## Where an edge network element starts and ends

<!-- key: dymaptic.GeoBlazor.Components.NetworkElement#property:PositionFrom#1 hash: ae53b3d0db2b954c -->

```csharp
// A line feature with objectId 100 and two midspan junctions splits into three edges, and each
// edge reports the fraction of the line it covers.
var edge = new NetworkElement(objectId: new ObjectId(100), positionFrom: 0.33, positionTo: 0.66);

double? positionFrom = edge.PositionFrom;
double? positionTo = edge.PositionTo;
```
