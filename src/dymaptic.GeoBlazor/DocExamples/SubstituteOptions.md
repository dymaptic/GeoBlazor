## Substitute a date value

<!-- key: dymaptic.GeoBlazor.Options.SubstituteOptions#class:SubstituteOptions#1 hash: 2b2033331ee8b46d -->

```csharp
// ArcGIS: intl.substitute("Date: {time}", data, { format: { … } }). GeoBlazor builds the same string itself.
string text = $"Date: {time:yyyy/M/d H:m}";
```

## Substitute two formats

<!-- key: dymaptic.GeoBlazor.Options.SubstituteOptions#class:SubstituteOptions#2 hash: 280e17c3a8750eff -->

```csharp
// Each placeholder can carry its own format, as the ArcGIS format map does.
string text = $"In {time:MMMM} of {time:yyyy}";
```
