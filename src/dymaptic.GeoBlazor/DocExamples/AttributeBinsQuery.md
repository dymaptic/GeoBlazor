## Filter bins by a where clause

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:Where#2 hash: 0833983feca1d58f -->

```csharp
// ArcGIS: query.where = "POP04 > " + population. GeoBlazor builds the same clause on AttributeBinsQuery.
AttributeBinsQuery binsQuery = new() { Where = $"POP04 > {population}" };
AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```

## Query bins inside a time extent

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:TimeExtent#1 hash: 8c37837596d3e558 -->

```csharp
// ArcGIS: new Query({ timeExtent }) handed to layerView.queryFeatures. In GeoBlazor the bin query carries
// the extent itself, and TimeExtent takes DateTime values rather than JavaScript Date objects.
AttributeBinsQuery binsQuery = new()
{
    TimeExtent = new TimeExtent(new DateTime(1992, 1, 1), new DateTime(1992, 12, 31))
};

AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```

## Filter bins by a field value

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:Where#1 hash: d0d80a7b92be3479 -->

```csharp
// ArcGIS: query.where = "NAME = '" + stateName + "'". GeoBlazor takes the same clause as a property.
AttributeBinsQuery binsQuery = new() { Where = $"NAME = '{stateName}'" };
AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```

## Bin features near a location

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:Units#1 hash: f1d4e82754b97fab -->

```csharp
// ArcGIS: a layerView query with geometry, distance and returnGeometry. GeoBlazor puts the same three on
// the bin query; Units names the unit the distance is measured in.
AttributeBinsQuery binsQuery = new()
{
    Geometry = clickPoint,
    Distance = 2 * view.Resolution,
    Units = QueryUnits.Meters,
    ReturnGeometry = true
};

AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```

## Group date bins by a time zone

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:OutTimeZone#1 hash: a936947fdbfc19cb -->

```csharp
// ArcGIS: new AttributeBinsQuery({ binParameters, outTimeZone }). GeoBlazor takes the same two properties,
// so the bin boundaries are reported in Eastern time rather than UTC.
AttributeBinsQuery binsQuery = new()
{
    BinParameters = new DateBinParameters
    {
        Field = "RecordedDate",
        Interval = new DateBinTimeInterval(TemporalUnit.Months, 3),
        Start = new DateTime(1980, 1, 2, 0, 0, 0, DateTimeKind.Utc),
        End = new DateTime(1980, 3, 1, 0, 0, 0, DateTimeKind.Utc)
    },
    OutTimeZone = "America/New_York"
};

AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```

## Average a field per bin

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:OutStatistics#1 hash: da92dac855f2f275 -->

```csharp
// ArcGIS: new AttributeBinsQuery({ binParameters, outStatistics }). GeoBlazor pairs the same fixed-interval
// bin parameters with a StatisticDefinition in OutStatistics.
AttributeBinsQuery binsQuery = new()
{
    BinParameters = new FixedIntervalBinParameters
    {
        Field = "temp",
        Interval = 5,
        Start = new NumberOrDate(0),
        End = new NumberOrDate(30)
    },
    OutStatistics =
    [
        new StatisticDefinition
        {
            StatisticType = StatisticDefinitionStatisticType.Avg,
            OnStatisticField = "temp",
            OutStatisticFieldName = "temp_avg"
        }
    ]
};

AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```

## Bins for features that contain a geometry

<!-- key: dymaptic.GeoBlazor.Model.AttributeBinsQuery#property:SpatialRelationship#1 hash: dbf496d368aa2302 -->

```csharp
// ArcGIS: new Query({ spatialRelationship: "contains" }). GeoBlazor takes the same relationship as an enum.
AttributeBinsQuery binsQuery = new() { SpatialRelationship = RestSpatialRelationship.Contains };

AttributeBinsFeatureSet? bins = await featureLayer.QueryAttributeBins(binsQuery);
```
