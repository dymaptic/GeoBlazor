## Data layer filtered by a where clause

<!-- key: dymaptic.GeoBlazor.Model.DataLayer#property:Where#1 hash: 219cd459f70b1b67 -->

```csharp
// ArcGIS: stops.where = "POP2000 > 350000". GeoBlazor: the same property on the record, which is one arm of
// INetworkInput, the type the network analysis parameters take their facilities from.
DataLayer stops = new() { Name = "Hospitals", Where = "POP2000 > 350000" };

ClosestFacilityParameters parameters = new(Facilities: stops);
```

## Data layer spatial relationship

<!-- key: dymaptic.GeoBlazor.Model.DataLayer#property:SpatialRelationship#1 hash: 30c5146fab753595 -->

```csharp
// ArcGIS: stops.spatialRelationship = "contains". GeoBlazor: the same property, typed as the
// RestSpatialRelationship enum rather than a string.
DataLayer stops = new()
{
    Name = "Hospitals",
    SpatialRelationship = RestSpatialRelationship.Contains
};
```

## Data layer geometry from the view extent

<!-- key: dymaptic.GeoBlazor.Model.DataLayer#property:Geometry#1 hash: 3e91b50f4443c7fa -->

```csharp
// ArcGIS: stops.geometry = view.extent. GeoBlazor reads the same extent asynchronously, and pairs it with a
// geometry type so the service knows how to interpret it.
Extent? extent = await mapView.GetExtent();

DataLayer stops = new()
{
    Name = "Hospitals",
    Geometry = extent,
    GeometryType = RestGeometryType.Envelope
};
```

## Data layer name

<!-- key: dymaptic.GeoBlazor.Model.DataLayer#property:Name#1 hash: 8d0f90abee4f962a -->

```csharp
// ArcGIS: stops.name = "Hospitals". GeoBlazor: the same property, naming the layer in the map service.
DataLayer stops = new() { Name = "Hospitals" };
```
