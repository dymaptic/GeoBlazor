## Endpoints of a relationship type

<!-- key: dymaptic.GeoBlazor.Model.RelationshipType#property:EndPoints#1 hash: e7c95acc7768f830 -->

```csharp
// ArcGIS writes the endpoints as JSON: originEntityType / destinationEntityType. GeoBlazor takes the same pair
// as a RelationshipTypeEndPoints record on the relationship type.
RelationshipType employedBy = new()
{
    Name = "employed_by",
    Alias = "Employed by",
    Role = NamedObjectType.Regular,
    EndPoints = [new RelationshipTypeEndPoints("Company", "Person")]
};
```
