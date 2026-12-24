## Fields for a client-side layer

<!-- key: dymaptic.GeoBlazor.Components.Field#class:Field#1 hash: 9285eb0333ad80a0 -->

```csharp
// ArcGIS autocasts plain objects to esri/layers/support/Field. GeoBlazor uses the Field type.
var fields = new List<Field>
{
    new Field { Name = "ObjectID", Alias = "ObjectID", Type = FieldType.Oid },
    new Field { Name = "title", Alias = "title", Type = FieldType.String },
    new Field { Name = "type", Alias = "type", Type = FieldType.String },
    new Field { Name = "mag", Alias = "Magnitude", Type = FieldType.Double }
};

var featureLayer = new FeatureLayer();
featureLayer.Fields = fields;
featureLayer.ObjectIdField = "ObjectID";
```

## Read a field's coded-value domain

<!-- key: dymaptic.GeoBlazor.Components.Field#property:Domain#1 hash: ebd6935ed5fe70c0 -->

```csharp
// ArcGIS compares domain.type === "coded-value". GeoBlazor tests the domain type instead.
await featureLayer.Load();

foreach (Field field in featureLayer.Fields ?? [])
{
    if (field.Domain is CodedValueDomain domain)
    {
        Console.WriteLine($"{field.Name}: {domain.Type} {domain.Name}");

        foreach (CodedValue codedValue in domain.CodedValues)
        {
            Console.WriteLine($"name: {codedValue.Name} code: {codedValue.Code}");
        }
    }
}
```
