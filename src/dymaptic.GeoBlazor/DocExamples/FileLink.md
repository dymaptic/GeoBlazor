## Read the exported print links

<!-- key: dymaptic.GeoBlazor.Model.FileLink#class:FileLink#1 hash: 2098e2047dafe22d -->

```csharp
// ArcGIS: a requestInterceptor reads print.exportedLinks.items[0] when the service responds.
// GeoBlazor: the PrintWidget keeps the exported links itself, so no interceptor is needed.
IReadOnlyList<FileLink>? links = await printWidget.GetExportedLinks();
FileLink? link = links is { Count: > 0 } ? links[0] : null;

Console.WriteLine($"{link?.Name}: {link?.Url}");
```
