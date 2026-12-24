## Popup field configuration

<!-- key: dymaptic.GeoBlazor.Model.PopupUtilsConfig#class:PopupUtilsConfig#1 hash: 155e553f4b3792e6 -->

```csharp
// ArcGIS: a popupUtils config object with autocast fields. GeoBlazor: PopupUtilsConfig takes
// GeoBlazor Field records, so each field is constructed rather than written as an object literal.
var config = new PopupUtilsConfig(
    Fields:
    [
        new Field(name: "NAME", alias: "Name"),
        new Field(name: "County", alias: "County"),
        new Field(name: "ALAND", alias: "Land")
    ],
    EditFieldsInfo: null,
    ObjectIdField: "OBJECTID",
    DisplayField: "County",
    Title: "County land");
```
