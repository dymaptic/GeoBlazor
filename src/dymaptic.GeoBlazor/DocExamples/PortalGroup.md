## Fetch the members of each featured group

<!-- key: dymaptic.GeoBlazor.Model.PortalGroup#parameter:FetchMembers.Options#1 hash: 52781143234ced73 -->

```csharp
// ArcGIS: portal.fetchFeaturedGroups().then(groups => group.fetchMembers()). GeoBlazor awaits both calls,
// and FetchMembers returns the owner, admins and users in one record.
Portal portal = new() { Url = "https://www.arcgis.com" };
PortalGroup[]? groups = await portal.FetchFeaturedGroups();

foreach (PortalGroup group in groups ?? [])
{
    Members? members = await group.FetchMembers();

    Console.WriteLine($"{group.Title}: owner {members?.Owner}, {members?.Users.Count ?? 0} members");
}
```

## Fetch the category schema of each featured group

<!-- key: dymaptic.GeoBlazor.Model.PortalGroup#parameter:FetchCategorySchema.Options#1 hash: b2c52be11e7e0862 -->

```csharp
// ArcGIS: group.fetchCategorySchema().then(schemas => …). GeoBlazor returns the schema as JSON strings.
Portal portal = new() { Url = "https://www.arcgis.com" };
PortalGroup[]? groups = await portal.FetchFeaturedGroups();

foreach (PortalGroup group in groups ?? [])
{
    string[]? schemas = await group.FetchCategorySchema();

    foreach (string schema in schemas ?? [])
    {
        Console.WriteLine($"schema: {schema}");
    }
}
```
