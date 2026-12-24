## Declare a property's field type

<!-- key: dymaptic.GeoBlazor.Model.GraphProperty#property:FieldType#1 hash: 0112643be8e3ddd9 -->

```csharp
// ArcGIS lists the field type strings a property can carry, such as "esriFieldTypeInteger". GeoBlazor models
// them as the EsriFieldType enum, so a property declares its type by enum value rather than by string.
GraphProperty population = new()
{
    Name = "Population",
    Alias = "Population",
    FieldType = EsriFieldType.EsriFieldTypeInteger,
    Nullable = true,
    Editable = true,
    Required = false,
    DefaultVisibility = true,
    SystemMaintained = false
};
```

## A relationship type and its properties

<!-- key: dymaptic.GeoBlazor.Model.GraphProperty#class:GraphProperty#2 hash: 2c6c2e607268cb30 -->

```csharp
// ArcGIS: a relationship type definition whose properties are GraphProperty JSON objects. GeoBlazor takes the
// same property records, and the type itself carries no settable properties, so everything goes in the
// constructor.
RelationshipType employedBy = new(
    FieldIndexes: null,
    Name: "employed_by",
    Alias: "Employed By",
    Role: NamedObjectType.Regular,
    Properties:
    [
        new GraphProperty
        {
            Name = "id",
            Alias = "id",
            FieldType = EsriFieldType.EsriFieldTypeGUID,
            Editable = false,
            Required = true,
            Nullable = false,
            DefaultVisibility = true,
            SystemMaintained = true
        },
        new GraphProperty
        {
            Name = "start_date",
            Alias = "Start Date",
            FieldType = EsriFieldType.EsriFieldTypeString,
            Editable = true,
            Required = true,
            Nullable = false,
            DefaultVisibility = true,
            SystemMaintained = false
        }
    ]);
```

## The properties an entity type declares

<!-- key: dymaptic.GeoBlazor.Model.GraphProperty#class:GraphProperty#1 hash: 0be7cfaa996e7758 -->

```csharp
// ArcGIS: a list of property definitions for the "person" entity type. GeoBlazor takes the same records on the
// entity type; the "searchable" flag has no member, so it is left out here.
EntityType person = new(
    FieldIndexes: null,
    Name: "person",
    Alias: "Person",
    Role: NamedObjectType.Regular,
    Properties:
    [
        new GraphProperty
        {
            Name = "first_name",
            Alias = "First Name",
            FieldType = EsriFieldType.EsriFieldTypeString,
            DefaultVisibility = true,
            Editable = true,
            HasM = false,
            HasZ = false,
            Nullable = true,
            Required = false,
            SystemMaintained = false
        },
        new GraphProperty
        {
            Name = "age",
            Alias = "Age",
            FieldType = EsriFieldType.EsriFieldTypeDouble,
            DefaultVisibility = true,
            Editable = true,
            HasM = false,
            HasZ = false,
            Nullable = false,
            Required = false,
            SystemMaintained = false
        }
    ]);
```
