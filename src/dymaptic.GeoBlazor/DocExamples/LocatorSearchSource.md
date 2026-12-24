## Locator source with an API key

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:ApiKey#1 hash: 6dc3c51297d2fc4a -->

```razor
@* ArcGIS assigns sources on the search element; GeoBlazor passes them to the widget. *@
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
    </Map>
    <SearchWidget Sources="@_sources" Position="OverlayPosition.TopRight" />
</MapView>

@code {
    private readonly LocatorSearchSource[] _sources =
    [
        new(
            url: "https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer",
            apiKey: "YOUR_API_KEY",
            name: "apiKey locator",
            placeholder: "APIs are Key")
    ];
}
```

## Default zoom scale on the first source

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:DefaultZoomScale#1 hash: fd7d4bc745baad1a -->

```csharp
// ArcGIS waits with reactiveUtils for search.state === "ready" before touching the first
// source. GeoBlazor sets the scale on the source you already hold.
await _sources[0].SetDefaultZoomScale(100000);
```

## Restrict a locator to an extent

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:Filter#1 hash: ab522bc264ac6bb1 -->

```csharp
// ArcGIS: filter: searchExtent, an extent the locator is limited to.
var theExtent = new Extent(
    xmin: 11376463,
    ymin: -5163501,
    xmax: 18890529,
    ymax: -662888,
    spatialReference: new SpatialReference(wkid: 3857));

var source = new LocatorSearchSource(
    url: "https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer",
    placeholder: "Carmen Sandiego",
    maxResults: 3,
    filter: new SearchFilter(Geometry: theExtent));
```

## Restrict a layer search to an extent and a where clause

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:Filter#2 hash: 1c819d70380e9cfc -->

```csharp
// ArcGIS: filter: { geometry: theExtent, where: "…" } on a layer search source.
var theExtent = new Extent(
    xmin: 11376463,
    ymin: -5163501,
    xmax: 18890529,
    ymax: -662888,
    spatialReference: new SpatialReference(wkid: 3857));

var source = new LayerSearchSource(
    layer: featureLayerTourism,
    placeholder: "Darwin",
    maxResults: 5,
    searchFields: ["POI"],
    displayField: "POI",
    name: "In a Sunburned Country",
    filter: new SearchFilter(Geometry: theExtent, Where: "TERRITORY = 'Northern Territory'"));
```

## Turn off local search on a locator source

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:LocalSearchDisabled#1 hash: 56404d7b5c15f413 -->

```csharp
var source = new LocatorSearchSource(
    url: "https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer",
    apiKey: "YOUR_API_KEY",
    name: "ArcGIS World Geocoding Service",
    placeholder: "example: Campton, NH",
    singleLineFieldName: "SingleLine",
    localSearchDisabled: true);
```

## Locator location type

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:LocationType#1 hash: db8b6251407ee152 -->

```csharp
// ArcGIS waits for search.state === "ready" and then sets locationType on the first source.
await _sources[0].SetLocationType(LocatorSearchLocationType.Rooftop);
```

## Locator source URL

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:Url#1 hash: 940d4fdda50a4245 -->

```csharp
// ArcGIS assigns one source with a geocode URL; the URL is the constructor parameter here.
var source = new LocatorSearchSource(url: "https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer");
```

## Zoom scale on a locator source

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:ZoomScale#1 hash: e044840dea6ad104 -->

```csharp
var source = new LocatorSearchSource(
    url: "https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer",
    name: "LocatorSearchSource",
    zoomScale: 500000);
```

## Zoom scale on a layer search source

<!-- key: dymaptic.GeoBlazor.Components.LocatorSearchSource#property:ZoomScale#2 hash: fa84bf61fdaf00d1 -->

```csharp
var source = new LayerSearchSource(
    layer: featureLayer,
    searchFields: ["Name", "Team"],
    name: "LayerSearchSource",
    zoomScale: 500000);
```
