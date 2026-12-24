## Configure the popup's fields

<!-- key: dymaptic.GeoBlazor.Model.FieldInfosConfig#class:FieldInfosConfig#1 hash: 24b002b331c5ca9e -->

```csharp
// ArcGIS: an array of { name, alias, type } objects that autocast to Field for a popup template.
// GeoBlazor: build the Field records inside a FieldInfosConfig; the string type names become FieldType values.
var fieldsConfig = new FieldInfosConfig
{
    Fields =
    [
        new Field { Name = "NAME", Alias = "Name", Type = FieldType.String },
        new Field { Name = "County", Alias = "County", Type = FieldType.String },
        new Field { Name = "ALAND", Alias = "Land", Type = FieldType.Double }
    ]
};
```
