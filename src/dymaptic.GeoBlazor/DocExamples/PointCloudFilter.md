## Filter by point return type

<!-- key: dymaptic.GeoBlazor.Model.PointCloudFilter#class:PointCloudFilter#2 hash: 3fe1113465cd951d -->

```csharp
// ArcGIS: { type: "return", field: "RETURNS", values: [...] }. GeoBlazor: the return arm is its own record, and
// its values are the PointCloudStatus enum rather than strings.
PointCloudReturnFilter returnFilter = new(Field: "RETURNS",
    IncludedReturns: [PointCloudStatus.FirstOfMany, PointCloudStatus.Single]);

await pointCloudLayer.AddToFilters(returnFilter);
```

## Filter by class code

<!-- key: dymaptic.GeoBlazor.Model.PointCloudFilter#class:PointCloudFilter#1 hash: c3abe67643b1fde1 -->

```csharp
// ArcGIS: { type: "value", field: "CLASS_CODE", mode: "include", values: [2, 6] }. GeoBlazor: the value arm,
// with the mode as an enum.
PointCloudValueFilter valueFilter = new(Field: "CLASS_CODE",
    Mode: PointCloudValueFilterMode.Include,
    Values: [2, 6]);

await pointCloudLayer.AddToFilters(valueFilter);
```
