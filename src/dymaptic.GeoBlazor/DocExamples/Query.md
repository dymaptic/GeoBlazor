## Query with calculated fields

<!-- key: dymaptic.GeoBlazor.Model.Query#property:OutFields#2 hash: 278ddfe6ae5b0cc8 -->

```csharp
// ArcGIS: query.outFields = [...]. GeoBlazor takes the same field list, SQL expressions included.
Query query = new()
{
    OutFields = ["( (POP2020 - POP2010) / POP2010 ) * 100 as POP_CHANGE_2020", "NAME", "POP2020"]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Query for a few field values

<!-- key: dymaptic.GeoBlazor.Model.Query#property:OutFields#1 hash: 460eb6a1e3c5108c -->

```csharp
// ArcGIS: query.outFields = [...]. GeoBlazor names the same three attributes.
Query query = new() { OutFields = ["NAME", "STATE_ABBR", "POP04"] };

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Query a relation parameter

<!-- key: dymaptic.GeoBlazor.Model.Query#property:RelationParameter#1 hash: 294659c1dda5e35e -->

```csharp
// ArcGIS: new Query({ relationParameter }). GeoBlazor takes the same per-relation flag string.
Query query = new() { RelationParameter = "FFFTTT***" };
```

## Sum a field

<!-- key: dymaptic.GeoBlazor.Model.Query#property:OutStatistics#1 hash: 5049b111f52e35a3 -->

```csharp
// ArcGIS: query.outStatistics = [statisticDefinition]. GeoBlazor builds the same StatisticDefinition.
Query query = new()
{
    OutStatistics =
    [
        new StatisticDefinition
        {
            StatisticType = StatisticDefinitionStatisticType.Sum,
            OnStatisticField = "POP2000",
            OutStatisticFieldName = "TotalPop"
        }
    ]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Filter grouped statistics with a having clause

<!-- key: dymaptic.GeoBlazor.Model.Query#property:Having#1 hash: 530553c95fe142ed -->

```csharp
// ArcGIS: query.having = "AVG(CUSTOMERS) >= 1,000 AND MIN(RATING) >= 3". GeoBlazor takes the same clause
// alongside the statistics it filters and the fields they are grouped by.
Query query = new()
{
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "CUSTOMERS",
            OutStatisticFieldName = "avg_customers",
            StatisticType = StatisticDefinitionStatisticType.Avg
        },
        new StatisticDefinition
        {
            OnStatisticField = "RATING",
            OutStatisticFieldName = "min_rating",
            StatisticType = StatisticDefinitionStatisticType.Min
        },
        new StatisticDefinition
        {
            OnStatisticField = "1=1",
            OutStatisticFieldName = "total_businesses",
            StatisticType = StatisticDefinitionStatisticType.Count
        }
    ],
    GroupByFieldsForStatistics = ["region"],
    Having = "AVG(CUSTOMERS) >= 1000 AND MIN(RATING) >= 3"
};

// One row comes back per region where the average daily customers beat 1,000 and the worst rating is 3 or more.
FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Group statistics by a field

<!-- key: dymaptic.GeoBlazor.Model.Query#property:GroupByFieldsForStatistics#1 hash: 8f8f96eeef319eff -->

```csharp
// ArcGIS: query.groupByFieldsForStatistics = ["region"]. GeoBlazor takes the same grouping list.
Query query = new()
{
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "CUSTOMERS",
            OutStatisticFieldName = "avg_customers",
            StatisticType = StatisticDefinitionStatisticType.Avg
        },
        new StatisticDefinition
        {
            OnStatisticField = "RATING",
            OutStatisticFieldName = "min_rating",
            StatisticType = StatisticDefinitionStatisticType.Min
        },
        new StatisticDefinition
        {
            OnStatisticField = "1=1",
            OutStatisticFieldName = "total_businesses",
            StatisticType = StatisticDefinitionStatisticType.Count
        }
    ],
    GroupByFieldsForStatistics = ["region"]
};

// One row comes back per region in the layer.
FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Quantize the returned geometry

<!-- key: dymaptic.GeoBlazor.Model.Query#property:QuantizationParameters#1 hash: a77fb610fbd766b7 -->

```csharp
// ArcGIS: query.quantizationParameters = { mode, originPosition, tolerance, extent }. GeoBlazor takes the
// same four as a QuantizationParameters record.
Query query = new()
{
    QuantizationParameters = new QuantizationParameters
    {
        Mode = QuantizationParametersMode.View,
        OriginPosition = OriginPosition.UpperLeft,
        Tolerance = 4820,
        Extent = featureLayer.FullExtent
    }
};
```

## Query the features of a cluster

<!-- key: dymaptic.GeoBlazor.Model.Query#property:AggregateIds#1 hash: be0ac00f9a587afb -->

```csharp
// ArcGIS: query.aggregateIds = [clusterGraphic.getObjectId()]. GeoBlazor takes the same id list, so the
// query runs against the features the cluster graphic stands for.
if (clusterGraphic.IsAggregate == true)
{
    ObjectId? objectId = await clusterGraphic.GetObjectId();
    query.AggregateIds = [objectId!.ToString()!];
}
```

## Build a query on the layer

<!-- key: dymaptic.GeoBlazor.Model.Query#class:Query#1 hash: 7c2548a0b6bd2eee -->

```csharp
// ArcGIS: featureLayer.createQuery(). GeoBlazor creates the same pre-populated query as an awaitable call
// on the layer, so the layer's own fields and out spatial reference come along.
Query? query = await featureLayer.CreateQuery();
query!.Where = "STATE_NAME = 'Washington'";
query.OutFields =
[
    "STATE_NAME", "COUNTY_NAME", "POPULATION", "(POPULATION / AREA) as 'POP_DENSITY'"
];

// The feature set carries STATE_NAME, COUNTY_NAME, POPULATION and the calculated POP_DENSITY.
FeatureSet? featureSet = await featureLayer.QueryFeatures(query);
```

## Three statistics in one query

<!-- key: dymaptic.GeoBlazor.Model.Query#class:Query#6 hash: a2d8412e01f2f888 -->

```csharp
// ArcGIS: three statistics definitions pushed into query.outStatistics. GeoBlazor takes one
// StatisticDefinition per statistic, and a SQL expression is a valid OnStatisticField.
Query query = new()
{
    Where = "STATE_NAME = 'Washington'",
    OutStatistics =
    [
        new StatisticDefinition
        {
            OnStatisticField = "POP_2015",
            OutStatisticFieldName = "Pop_2015_sum",
            StatisticType = StatisticDefinitionStatisticType.Sum
        },
        new StatisticDefinition
        {
            OnStatisticField = "POP_2015",
            OutStatisticFieldName = "Pop_2015_avg",
            StatisticType = StatisticDefinitionStatisticType.Avg
        },
        new StatisticDefinition
        {
            OnStatisticField = "POP_2015 - POP_2010",
            OutStatisticFieldName = "avg_pop_change_2015_2010",
            StatisticType = StatisticDefinitionStatisticType.Avg
        }
    ]
};

FeatureSet? results = await featureLayer.QueryFeatures(query);

// The statistics arrive as attributes on the single returned feature.
Graphic? feature = results?.Features?.FirstOrDefault();

if (feature?.Attributes is not null)
{
    Console.WriteLine($"The total population in WA is {feature.Attributes["Pop_2015_sum"]}");
    Console.WriteLine($"The average population in WA counties is {feature.Attributes["Pop_2015_avg"]}");
    Console.WriteLine($"The average population change is {feature.Attributes["avg_pop_change_2015_2010"]}");
}
```

## Query near the pointer

<!-- key: dymaptic.GeoBlazor.Model.Query#class:Query#4 hash: b19b941703d75129 -->

```csharp
// ArcGIS: view.on("pointer-move", …) with view.toMap(event). GeoBlazor's MapView raises OnPointerMove and
// ToMap turns the screen point into a map point.
async Task OnPointerMove(PointerEvent pointerEvent)
{
    // ArcGIS: view.toMap(event). GeoBlazor takes a ScreenPoint, built from the event's coordinates.
    Point? mapPoint = await mapView.ToMap(new ScreenPoint(pointerEvent.X, pointerEvent.Y));

    Query query = new()
    {
        Geometry = mapPoint,
        Distance = 2,
        Units = QueryUnits.Miles,
        SpatialRelationship = RestSpatialRelationship.Intersects, // this is the default
        ReturnGeometry = true,
        OutFields = ["POPULATION"]
    };

    // The following line returns features within two miles of the pointer's location.
    FeatureSet? results = await featureLayer.QueryFeatures(query);
}
```

## Query a time extent

<!-- key: dymaptic.GeoBlazor.Model.Query#class:Query#5 hash: d6d2b134c507c7fb -->

```csharp
// ArcGIS: new Query({ outFields, where, timeExtent }). GeoBlazor takes the same three, with DateTime values
// in place of JavaScript Date objects.
Query query = new()
{
    OutFields = ["Name, WindSpeed"],
    Where = "Name = 'Katrina'",
    TimeExtent = new TimeExtent(new DateTime(2005, 8, 30), new DateTime(2005, 8, 31))
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Query a date field by its own time zone

<!-- key: dymaptic.GeoBlazor.Model.Query#class:Query#3 hash: 2b21a3ebf819d4ec -->

```csharp
// ArcGIS: reads the field's time zone, shifts the date into it and writes a DATE literal into the where
// clause. GeoBlazor has no equivalent of fieldsIndex.getTimeZone, so the field's time zone is named here and
// the value is formatted the same way.
DateTimeOffset queryDate = DateTimeOffset.FromUnixTimeMilliseconds(1325408400000); // 01/01/2012 9:00:00 AM GMT
TimeZoneInfo fieldTimeZone = TimeZoneInfo.FindSystemTimeZoneById("Pacific Standard Time");
string where = $"DateTime_PST < DATE '{TimeZoneInfo.ConvertTime(queryDate, fieldTimeZone):yyyy-MM-dd HH:mm:ss}'";

LayerFeatureFilter filter = new() { Where = where };

// The layer view clips to the features that match the clause.
await featureLayerView.SetFilter(filter);
```

## Query multipatch features by their footprint

<!-- key: dymaptic.GeoBlazor.Model.Query#property:MultipatchOption#1 hash: fe55b6c6c4aad473 -->

```csharp
// ArcGIS: new Query({ objectIds, multipatchOption: "xyFootprint", … }) run through executeQueryJSON against a
// service url. GeoBlazor runs the same query against the layer itself.
Query query = new()
{
    ObjectIds = [new ObjectId(22)],
    MultipatchOption = QueryMultipatchOption.XyFootprint,
    OutFields = ["*"],
    ReturnGeometry = true
};

FeatureSet? results = await featureLayer.QueryFeatures(query);
```

## Date literals in a where clause

<!-- key: dymaptic.GeoBlazor.Model.Query#class:Query#2 hash: efadf74373527c53 -->

```csharp
// ArcGIS's page lists the date literal forms its where clauses accept. GeoBlazor sends the clause to the same
// service, so the same literals work, with DateTime values formatted into them.
Query timestampQuery = new() { Where = "RecordedDate = TIMESTAMP '2020-04-17 13:45:00'" };
Query dateQuery = new() { Where = "SurveyDate = DATE '2020-04-17'" };
Query timeQuery = new() { Where = "StartTime = TIME '09:30:00'" };
Query offsetQuery = new() { Where = "SentAt = TIMESTAMP '2020-04-17 09:30:00 -07:00'" };
```
