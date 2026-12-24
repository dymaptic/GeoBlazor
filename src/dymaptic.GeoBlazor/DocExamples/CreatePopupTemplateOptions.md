## CreatePopupTemplateOptions

<!-- key: dymaptic.GeoBlazor.Options.CreatePopupTemplateOptions#class:CreatePopupTemplateOptions#1 hash: 33d749bb4bd6d287 -->

```csharp
// ArcGIS passes a Set of visible field names. GeoBlazor takes collections.
var options = new CreatePopupTemplateOptions(
    IgnoreFieldTypes: [FieldType.Date],
    VisibleFieldNames: ["NAME", "ALAND"]);

PopupTemplate? template = await featureLayer.CreatePopupTemplate(options);
```
