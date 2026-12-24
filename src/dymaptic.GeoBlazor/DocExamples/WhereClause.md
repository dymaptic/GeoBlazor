## Field names

<!-- key: dymaptic.GeoBlazor.Model.WhereClause#property:FieldNames#1 hash: 1ba96a8275c67680 -->

```csharp
// ArcGIS: sql.parseWhereClause(layer.definitionExpression, layer.fieldsIndex).then(clause => clause.fieldsNames).
// GeoBlazor: FieldNames lists the layer fields the expression references, and Query takes them as OutFields.
// There is no parseWhereClause entry point, so the clause arrives deserialized rather than parsed here.
IReadOnlyCollection<string>? fields = whereClause.FieldNames;

FeatureSet? results = await featureLayer.QueryFeatures(new Query
{
    Where = "1=1",
    OutFields = fields
});
```

## Test a feature

<!-- key: dymaptic.GeoBlazor.Model.WhereClause#parameter:TestFeature.Feature#1 hash: 2bdcb52badfce0c3 -->

```csharp
// ArcGIS: clause.testFeature(new Graphic({ attributes: { POPULATION: 300000 } })).
// GeoBlazor: TestFeature takes the attributes as a dictionary and reports whether the clause matches.
bool? matches = await whereClause.TestFeature(new Dictionary<string, string>
{
    ["POPULATION"] = "300000"
});

Console.WriteLine(matches); // True
```

## Calculate a value

<!-- key: dymaptic.GeoBlazor.Model.WhereClause#parameter:CalculateValue.Feature#1 hash: c97676868cf9b803 -->

```csharp
// ArcGIS: features.forEach(feature => total += clause.calculateValue(feature)).
// GeoBlazor: CalculateValue returns the evaluated number as a string; IsStandardized gates the expression.
double total = 0;

foreach (Graphic feature in featureSet?.Features ?? [])
{
    Dictionary<string, string> attributes = feature.Attributes
        .ToDictionary(pair => pair.Key, pair => pair.Value?.ToString() ?? string.Empty);

    if (double.TryParse(await whereClause.CalculateValue(attributes), out double amount))
    {
        total += amount;
    }
}

Console.WriteLine(total);
```
