## Create a feature from a template's prototype

<!-- key: dymaptic.GeoBlazor.Components.FeatureTemplate#property:Prototype#1 hash: 34887dc2aba711f5 -->

```csharp
// ArcGIS: fl.templates[0].prototype.attributes are copied onto a new Graphic clicked on the map.
// GeoBlazor keeps a template's default attributes on its Prototype, which is a Graphic.
async Task AddParkAsync(Point mapPoint)
{
    var featureLayer = new FeatureLayer(
        "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Parks/FeatureServer/0");

    var template = new FeatureTemplate(name: "Park")
    {
        Prototype = new Graphic(attributes: new AttributesDictionary(new Dictionary<string, object?>
        {
            ["type"] = "Park"
        }))
    };

    var newPark = new Graphic(mapPoint, attributes: template.Prototype?.Attributes);

    await featureLayer.ApplyEdits(new EditingEdits(AddFeatures: [newPark]));
}
```
