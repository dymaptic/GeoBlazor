## Error names

<!-- key: dymaptic.GeoBlazor.Enums.ElevationProfileErrorName#class:ElevationProfileErrorName#1 hash: 7e1ed4e0a1eaf2fe -->

```csharp
// ArcGIS reads error.name from a rejected promise. GeoBlazor reports a failed analysis as an exception, and the
// same names are the values of ElevationProfileErrorName: TooComplex, ElevationQueryError and Unknown.
try
{
    // ... run the elevation profile analysis
}
catch (Exception error)
{
    Console.WriteLine($"Error name: {error.Message}");
}
```
