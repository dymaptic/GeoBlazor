## Branch on the reason an elevation profile failed

<!-- key: dymaptic.GeoBlazor.Model.ElevationProfileError#property:Name#1 hash: 7e1ed4e0a1eaf2fe -->

```csharp
// ArcGIS: reads error.name in a catch handler. GeoBlazor reports the same failure as an enum on the analysis
// view, so the branch compares against ElevationProfileErrorName rather than a string.
ElevationProfileError? error = await profileView.GetError();

switch (error?.Name)
{
    case ElevationProfileErrorName.TooComplex:
        Console.WriteLine("The line crosses more ground than the profile can sample at once.");

        break;
    case ElevationProfileErrorName.ElevationQueryError:
        Console.WriteLine("The elevation service could not answer for part of the line.");

        break;
    case ElevationProfileErrorName.Unknown:
        Console.WriteLine("The elevation profile failed for an unknown reason.");

        break;
}
```
