## Apply edits to a feature service

<!-- key: dymaptic.GeoBlazor.Components.FeatureService#parameter:ApplyEdits.Options#1 hash: 1714a101839738a5 -->

```csharp
// ArcGIS: featureService.applyEdits([{ id: 0, addFeatures: [...] }], { honorSequenceOfEdits: false }).
// GeoBlazor takes one ServiceEdits per layer plus the options that steer the whole call.
var featureService = new FeatureService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Wildfire/FeatureServer");

await featureService.Load();

var feature = new Graphic(
    new Point(x: -1329300, y: 4038900, spatialReference: new SpatialReference(wkid: 102100)),
    attributes: new AttributesDictionary(new Dictionary<string, object?>
    {
        ["description"] = "Feature description"
    }));

List<ServiceEdits> edits =
[
    new ServiceEdits(0,
        AddAttachments: null,
        AddFeatures: [feature],
        DeleteAttachments: null,
        DeleteFeatures: null,
        UpdateAttachments: null,
        UpdateFeatures: null,
        IdentifierFields: new IdentifierFields(ObjectIdField: "OBJECTID"))
];

ServiceEditsResult[]? results = await featureService.ApplyEdits(edits,
    new ServiceEditOptions(GdbVersion: null, GlobalIdUsed: false, HonorSequenceOfEdits: false));
```
