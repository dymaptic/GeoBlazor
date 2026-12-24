## Filter portal basemaps with a function

<!-- key: dymaptic.GeoBlazor.Components.PortalBasemapsSource#property:FilterFunction#1 hash: e7882bda2f2ec161 -->

```csharp
// ArcGIS: an async filterFunction that drops the Oceans basemap.
var source = new PortalBasemapsSource(
    portal: new Portal(url: "https://arcgis.com"),
    onFilterFunction: FilterOutOceans);

Task<bool> FilterOutOceans(Basemap item, int index, IReadOnlyCollection<Basemap> array)
{
    // false leaves the basemap out of the gallery.
    return Task.FromResult(item.Title != "Oceans");
}
```

## Query portal basemaps with an object

<!-- key: dymaptic.GeoBlazor.Components.PortalBasemapsSource#property:Query#1 hash: b208cc1a2ac81257 -->

```csharp
// ArcGIS: query: { title: "United States Basemaps", owner: "Esri_cy_US" }.
var source = new PortalBasemapsSource(
    query: new PortalBasemapsSourceQuery(new Dictionary<string, string>
    {
        ["title"] = "United States Basemaps",
        ["owner"] = "Esri_cy_US"
    }));
```

## Query portal basemaps with a string

<!-- key: dymaptic.GeoBlazor.Components.PortalBasemapsSource#property:Query#2 hash: 76b972a72730fca2 -->

```csharp
// GeoBlazor models the query as name/value pairs, so the string form is the same record
// with one entry.
var source = new PortalBasemapsSource(
    query: new PortalBasemapsSourceQuery(new Dictionary<string, string>
    {
        ["where"] = "title:\"United States Basemaps\" AND owner:Esri_cy_US"
    }));
```
