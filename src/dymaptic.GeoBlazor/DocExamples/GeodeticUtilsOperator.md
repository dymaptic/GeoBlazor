## CalculateDistanceAndAzimuth

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodeticUtilsOperator#parameter:CalculateDistanceAndAzimuth.Options#1 hash: 7f6d674a7863fe5a -->

```csharp
Point point1 = new(x: -118.805, y: 34.027, spatialReference: new SpatialReference(wkid: 4326));
Point point2 = new(x: -118.802, y: 34.029, spatialReference: new SpatialReference(wkid: 4326));

CalculateDistanceAndAzimuthResult? result = await GeodeticUtilsOperator.CalculateDistanceAndAzimuth(point1, point2);
```

## PointFromDistance

<!-- key: dymaptic.GeoBlazor.Components.Operators.GeodeticUtilsOperator#parameter:PointFromDistance.Options#1 hash: b8fc7b378ea63cd7 -->

```csharp
Point start = new(x: -118.805, y: 34.027, spatialReference: new SpatialReference(wkid: 4326));

Point? point = await GeodeticUtilsOperator.PointFromDistance(start, distance: 350, azimuth: 45);
```
