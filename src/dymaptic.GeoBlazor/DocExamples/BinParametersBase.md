## Bins from a SQL expression

<!-- key: dymaptic.GeoBlazor.Model.BinParametersBase#property:Expression#1 hash: b9849c660ca2a986 -->

```csharp
// ArcGIS: binParameters with an expression and expressionValueType. GeoBlazor takes the same two on the bin
// parameters, so the bins are computed from the product of two fields rather than from one field's values.
AttributeBinsQuery binsQuery = new()
{
    BinParameters = new AutoIntervalBinParameters
    {
        NumBins = 5,
        Expression = "Quantity * SalesAmount",
        ExpressionValueType = ExpressionValueType.Double
    }
};

AttributeBinsFeatureSet? bins = await layer.QueryAttributeBins(binsQuery);
```

## Stack the bins by another field

<!-- key: dymaptic.GeoBlazor.Model.BinParametersBase#property:StackBy#1 hash: 298471e0035f8336 -->

```csharp
// ArcGIS: stackBy: { value, type, valueType, alias }. GeoBlazor takes value, type and alias as an
// AttributeBinsGrouping; the record's ValueType is typed as a grouping kind, so a value type such as "double"
// has no field to go in.
AttributeBinsQuery binsQuery = new()
{
    BinParameters = new AutoIntervalBinParameters
    {
        NumBins = 5,
        Field = "SalesTotal",
        StackBy = new AttributeBinsGrouping
        {
            Value = "EXTRACT(MONTH from invoiceDate)",
            Type = AttributeBinsGroupingTypeValue2.Expression,
            Alias = "Month"
        }
    }
};

AttributeBinsFeatureSet? result = await layer.QueryAttributeBins(binsQuery);
```

## Split the bins by a field

<!-- key: dymaptic.GeoBlazor.Model.BinParametersBase#property:SplitBy#1 hash: 7d06b17bff206321 -->

```csharp
// ArcGIS: splitBy: { type: "field", value: "Branch" }. GeoBlazor takes the same grouping record.
AttributeBinsQuery binsQuery = new()
{
    BinParameters = new AutoIntervalBinParameters
    {
        NumBins = 5,
        Field = "SalesTotal",
        SplitBy = new AttributeBinsGrouping
        {
            Type = AttributeBinsGroupingTypeValue2.Field,
            Value = "Branch"
        }
    }
};

AttributeBinsFeatureSet? result = await layer.QueryAttributeBins(binsQuery);
```
