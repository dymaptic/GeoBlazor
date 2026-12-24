## CSV layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#class:CSVLayer#1 hash: 1f4fa81771225081 -->

```razor
<MapView Longitude="-150" Latitude="30" Zoom="2">
    <Map>
        @* Latitude and Longitude columns in the CSV are read automatically. *@
        <CSVLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv"
                  Copyright="USGS Earthquakes" />
    </Map>
</MapView>
```

## Create a query

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#method:CreateQuery#1 hash: a9ef0ffeb63a9043 -->

```csharp
// ArcGIS returns the query object from layer.createQuery(); GeoBlazor awaits it.
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

Query query = (await layer.CreateQuery())!;

// A region of interest narrows the features the query can return.
query.Geometry = new Extent(-140, -160, 45, 15);

// Add to the layer's own definition expression rather than replacing it.
query.Where = $"{query.Where} AND mag > 2.5";

FeatureSet? results = await layer.QueryFeatures(query);
```

## Refresh the layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#method:Refresh#1 hash: 7155684248b71c54 -->

```csharp
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

// Ask the feed for a different set of records, then re-fetch.
layer.CustomParameters = new Dictionary<string, object> { ["limit"] = 10 };

// ArcGIS: csvLayer.refresh(); GeoBlazor awaits the same call.
await layer.Refresh();
```

## Query capabilities and statistics

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:Capabilities#1 hash: 85d43042d386c143 -->

```csharp
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

await layer.Load();

// Capabilities report what the service supports; statistics need a server-side query.
if (layer.Capabilities?.Query?.SupportsStatistics == true)
{
    Query query = (await layer.CreateQuery())!;

    query.OutStatistics =
    [
        new StatisticDefinition("POP_2015", "Pop_2015_sum", StatisticDefinitionStatisticType.Sum)
    ];

    FeatureSet? results = await layer.QueryFeatures(query);
    Graphic? first = results?.Features?.FirstOrDefault();
    Console.WriteLine($"Total Population: {first?.Attributes["Pop_2015_sum"]}");
}
```

## Create a CSV layer in code

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:Url#1 hash: f3d9bcb4ca8d4bf1 -->

```csharp
// The file needs latitude and longitude columns; the layer reads them when it loads.
var csvLayer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");
```

## Definition expression in the constructor

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:DefinitionExpression#1 hash: 47287e00b97929d5 -->

```razor
@* ArcGIS sets definitionExpression in the constructor; GeoBlazor sets the same thing as an attribute. *@
<CSVLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv"
          DefinitionExpression="mag >= 5" />
```

## Change the definition expression after load

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:DefinitionExpression#2 hash: ddc93407d43fd1f0 -->

```csharp
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

await layer.Load();

// ArcGIS: layer.definitionExpression = "mag >= 5". GeoBlazor pushes the change to the view for you.
await layer.SetDefinitionExpression("mag >= 5");
```

## Use every field

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OutFields#1 hash: da900292b1e83984 -->

```razor
@* "*" keeps every column of the file on the client. *@
<CSVLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv"
          OutFields="@(["*"])" />
```

## Use a subset of fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OutFields#2 hash: 2a38db8ee49f2d8b -->

```razor
@* Naming the columns keeps the client-side copy small. *@
<CSVLayer Url="https://example.com/counties.csv" OutFields="@(["NAME", "POP_2016", "FIPS"])" />
```

## Custom parameters on the request

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:CustomParameters#1 hash: 5cc85d5b998a1598 -->

```razor
@* ArcGIS takes a plain object; GeoBlazor takes a dictionary of the same query string values. *@
<CSVLayer Url="https://earthquake.usgs.gov/fdsnws/event/1/query"
          CustomParameters="@(new Dictionary<string, object>
          {
              ["format"] = "csv",
              ["starttime"] = "1900-01-01",
              ["endtime"] = "2021-01-01",
              ["minmagnitude"] = "8",
              ["orderby"] = "magnitude",
              ["limit"] = "3"
          })" />
```

## CSV layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:PortalItem#1 hash: 5e5292f7ff5d37e6 -->

```razor
@* The portal item id replaces the file URL as the layer's source. *@
<CSVLayer>
    <PortalItem PortalItemId="efda94edccb74f16b47b3d6e5ace9a57" />
</CSVLayer>
```

## Portal item from another portal

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:PortalItem#2 hash: e8060d26b232b80d -->

```razor
@* ArcGIS nests a Portal in the portal item; GeoBlazor renders it as a child of the item. *@
<CSVLayer>
    <PortalItem PortalItemId="efda94edccb74f16b47b3d6e5ace9a57">
        <Portal Url="https://jsapi.maps.arcgis.com/" />
    </PortalItem>
</CSVLayer>
```

## Spatial reference for the file's coordinates

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:SpatialReference#1 hash: 630027c8e46b8a96 -->

```razor
@* ArcGIS autocasts { wkid: 5936 }; GeoBlazor constructs the SpatialReference. *@
<CSVLayer Url="https://example.com/example.csv" SpatialReference="@(new SpatialReference(5936))" />
```

## Declare the field schema

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:Fields#1 hash: 549a580234928be3 -->

```razor
@* ArcGIS passes an array to layer.fields; GeoBlazor renders one Field child per column. *@
<CSVLayer Url="https://example.com/data.csv">
    <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
    <Field Name="description" Alias="Description" Type="FieldType.String" />
    <Field Name="title" Alias="Title" Type="FieldType.String" />
</CSVLayer>
```

## Simple renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:Renderer#1 hash: 01864c693b85d16b -->

```csharp
// ArcGIS autocasts { type: "simple", symbol: { type: "simple-marker", … } }.
// GeoBlazor builds the same renderer out of typed symbols.
var layer = new CSVLayer("https://example.com/points.csv")
{
    Renderer = new SimpleRenderer(
        symbol: new SimpleMarkerSymbol(
            outline: new Outline(color: new MapColor("white"), width: 0.5),
            color: new MapColor("black"),
            size: new Dimension(6)))
};
```

## Feature effect with a spatial filter

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:FeatureEffect#1 hash: 85437bd067faac50 -->

```csharp
var layer = new CSVLayer("https://example.com/points.csv");

// The ArcGIS sample buffers the mouse location; a fixed point stands in for it here.
var filterGeometry = new Point(longitude: -122.4194, latitude: 37.7749);

// Everything outside the 3 mile buffer of that point is grayed out and faded.
layer.FeatureEffect = new FeatureEffect(
    excludedEffect: new Effect("grayscale(100%) opacity(30%)"),
    filter: new LayerFeatureFilter(Geometry: filterGeometry, Distance: 3,
        Units: QueryUnits.Miles, SpatialRelationship: RestSpatialRelationship.Intersects));
```

## Feature effect on an attribute filter

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:FeatureEffect#2 hash: 007409d2c0d7b2a6 -->

```csharp
var layer = new CSVLayer("https://example.com/boroughs.csv");

// ArcGIS passes a FeatureFilter with a where clause; GeoBlazor's LayerFeatureFilter takes the same text.
layer.FeatureEffect = new FeatureEffect(
    excludedEffect: new Effect("blur(1px) brightness(65%)"),
    filter: new LayerFeatureFilter(Where: "BoroughEdge='true'"),
    includedEffect: new Effect("drop-shadow(3px, 3px, 3px, black)"));
```

## Scale-dependent display filters

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:DisplayFilterInfo#1 hash: 20cecdd5239264cd -->

```razor
@* Fewer streams are drawn as the view zooms out. ArcGIS builds the display filters from plain
   objects; GeoBlazor takes a DisplayFilterInfo record. *@
<CSVLayer Url="https://example.com/streams.csv"
          DisplayFilterInfo="@(new DisplayFilterInfo(
              Mode: DisplayFilterInfoMode.Scale,
              Filters:
              [
                  new DisplayFilter(MaxScale: 18_489_297.737236, MinScale: 0,
                      Title: "streamOrder >= 8", Where: "streamOrder >= 8"),
                  new DisplayFilter(MaxScale: 9_244_648.868618, MinScale: 18_489_297.737236,
                      Title: "streamOrder >= 6", Where: "streamOrder >= 6"),
                  new DisplayFilter(MaxScale: 577_790.5542885, MinScale: 9_244_648.868618,
                      Title: "streamOrder >= 4", Where: "streamOrder >= 4"),
                  new DisplayFilter(MaxScale: 0, MinScale: 577_790.5542885, Title: "all")
              ]))" />
```

## Cluster the features

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:FeatureReduction#1 hash: 40f684628ea09ed2 -->

```razor
@* ArcGIS sets featureReduction to { type: "cluster", … }; GeoBlazor renders the cluster component.
   The radius is a screen distance, so it is given in pixels. *@
<CSVLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv">
    <FeatureReductionCluster ClusterRadius="@("100px")" />
</CSVLayer>
```

## Thin the features instead of clustering

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:FeatureReduction#2 hash: 26dc5b47bb8ddf9f -->

```razor
@* The selection reduction drops features from the display rather than grouping them. *@
<CSVLayer Url="https://example.com/points.csv">
    <FeatureReductionSelection />
</CSVLayer>
```

## Bin the features

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:FeatureReduction#3 hash: 8f782625985f6f5e -->

```razor
@* Aggregates features into bins and colors each bin by how many features it holds. *@
<CSVLayer Url="https://example.com/points.csv">
    <FeatureReductionBinning>
        <SimpleRenderer>
            <SimpleFillSymbol>
                <Outline Color="@(new MapColor("white"))" Width="0.5" />
            </SimpleFillSymbol>
            <ColorVariable Field="aggregateCount">
                <ColorStop Value="1" Color="@(new MapColor("white"))" />
                <ColorStop Value="1000" Color="@(new MapColor("blue"))" />
            </ColorVariable>
        </SimpleRenderer>
        <PopupTemplate StringContent="This bin contains <b>{aggregateCount}</b> features."
                       FieldInfos="@([new FieldInfo("aggregateCount",
                           Format: new FieldInfoFormat(places: 0, digitSeparator: true))])" />
    </FeatureReductionBinning>
</CSVLayer>
```

## Draw order by field, ascending

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OrderBy#1 hash: 8a9dfda86f0ba55a -->

```razor
@* Features with smaller values draw on top of larger ones; ascending is the default. *@
<CSVLayer Url="https://example.com/cities.csv" OrderBy="@([new OrderByInfo(Field: "POPULATION")])" />
```

## Draw order by field, descending

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OrderBy#2 hash: 90d9a3fe46c5284b -->

```razor
@* Larger values draw on top of smaller ones. *@
<CSVLayer Url="https://example.com/cities.csv"
          OrderBy="@([new OrderByInfo(Field: "POPULATION", Order: SortOrder.Descending)])" />
```

## Draw order by date

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OrderBy#3 hash: 6e4b569a9c332ab3 -->

```razor
@* The most recent records draw on top of older ones. *@
<CSVLayer Url="https://example.com/alarms.csv"
          OrderBy="@([new OrderByInfo(Field: "Alarm_Date", Order: SortOrder.Descending)])" />
```

## Draw order by an Arcade expression

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OrderBy#4 hash: 4a123ff1adbd32d4 -->

```razor
@* Arcade decides the draw order: the longest watch durations go on top. *@
<CSVLayer Url="https://example.com/warnings.csv"
          OrderBy="@([new OrderByInfo(
              ValueExpression: "DateDiff($feature.Watch_End, $feature.Watch_Start, 'hours')",
              Order: SortOrder.Descending)])" />
```

## Draw order matching the size visual variable

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:OrderBy#5 hash: a20994199bf49383 -->

```csharp
var layer = new CSVLayer("https://example.com/cities.csv");

// ArcGIS reads the size variable off the renderer. The Renderer base does not declare
// VisualVariables, so cast to the concrete renderer type first.
if (layer.Renderer is SimpleRenderer { VisualVariables: not null } renderer)
{
    SizeVariable? sizeVariable = renderer.VisualVariables.OfType<SizeVariable>().FirstOrDefault();

    if (sizeVariable is not null)
    {
        await layer.SetOrderBy(
        [
            new OrderByInfo(Field: sizeVariable.Field, Order: SortOrder.Ascending,
                ValueExpression: sizeVariable.ValueExpression)
        ]);
    }
}
```

## Zoom the view to the layer's full extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#property:FullExtent#1 hash: 368e89b8aba090eb -->

```csharp
// ArcGIS: layer.when(() => view.extent = layer.fullExtent).
// GeoBlazor awaits the load, then moves the view.
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

await layer.Load();

// FullExtent is filled in once the layer has loaded.
await view.GoTo(layer.FullExtent);
```

## Query only when the service supports it

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#method:CreateQuery#3 hash: 6bdca66394f7dad9 -->

```csharp
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

await layer.Load();

// The ArcGIS sample checks capabilities.operations.supportsQuery before querying; GeoBlazor reads
// the same capability. A CSV layer returns features, where the imagery layer in the sample
// returns rasters through queryRasters.
if (layer.Capabilities?.Operations?.SupportsQuery == true)
{
    // ArcGIS returns the query from layer.createQuery(); GeoBlazor awaits it.
    Query query = (await layer.CreateQuery())!;

    FeatureSet? results = await layer.QueryFeatures(query);
}
```

## Seed a query from the layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.CSVLayer#method:CreateQuery#2 hash: 7cd29bd402c9b91d -->

```csharp
var layer = new CSVLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.csv");

await layer.Load();

// ArcGIS copies the layer's own settings onto a fresh Query; GeoBlazor's CreateQuery returns a
// Query that already carries them, so only the per-call choices are set here.
Query query = (await layer.CreateQuery())!;

// Ask for Z values only when the service carries them.
if (layer.Capabilities?.Data?.SupportsZ == true)
{
    query.ReturnZ = true;
}

query.ReturnGeometry = true;
query.OutFields = ["*"];
query.Where = layer.DefinitionExpression ?? "1=1";

FeatureSet? results = await layer.QueryFeatures(query);
```
