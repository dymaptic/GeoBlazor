## Popup title with a field placeholder

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateTitle#class:PopupTemplateTitle#1 hash: c9ba53d629f8e9ec -->

```csharp
// ArcGIS: popupTemplate.title = "Population in {NAME} County".
// GeoBlazor converts the string to a PopupTemplateTitle.
var popupTemplate = new PopupTemplate(title: "Population in {NAME} County");
```

## Popup title from a function

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateTitle#class:PopupTemplateTitle#2 hash: 5fef66e4e0c9b664 -->

```csharp
// ArcGIS assigns a function that receives the clicked feature. GeoBlazor names the same
// callback through FromFunction, and the template keeps the fields the callback reads.
var popupTemplate = new PopupTemplate(
    title: PopupTemplateTitle.FromFunction(CountyName),
    outFields: ["*"]);

Task<IPopupTemplateTitleFunctionValue> CountyName(PopupTemplateCreatorEvent popupEvent)
{
    // The layer id plus the county name of the clicked feature.
    string? county = popupEvent.Graphic.Attributes["NAME"] as string;
    string title = $"{popupEvent.Graphic.Origin?.LayerId}: {county}";

    return Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved(title));
}
```

## Popup title from a reverse geocode

<!-- key: dymaptic.GeoBlazor.Components.PopupTemplateTitle#class:PopupTemplateTitle#3 hash: a3dee0e4daa7515f -->

```csharp
// ArcGIS assigns a function that reverse geocodes event.mapPoint and returns a promise.
// GeoBlazor's title function is async in the same way.
var popupTemplate = new PopupTemplate(
    title: PopupTemplateTitle.FromFunction(AddressTitle),
    outFields: ["*"]);

async Task<IPopupTemplateTitleFunctionValue> AddressTitle(PopupTemplateCreatorEvent popupEvent)
{
    Point? location = popupEvent.Graphic.Geometry as Point;

    // Call your geocoding service with the location here and return the address.
    string address = location is null
        ? string.Empty
        : await _geocoder.ReverseGeocodeAsync(location);

    return new PopupTemplateTitleResolved(address);
}
```
