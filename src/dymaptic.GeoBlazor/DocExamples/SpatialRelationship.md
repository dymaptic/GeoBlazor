## SpatialRelationship

<!-- key: dymaptic.GeoBlazor.Enums.SpatialRelationship#class:SpatialRelationship#1 hash: e683fb04dc09d366 -->

```csharp
// The ArcGIS "contains" string is the Contains value of the enum.
var filter = new LayerFeatureFilter
{
    SpatialRelationship = SpatialRelationship.Contains,
    Geometry = statePolygon
};
```
