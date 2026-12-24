## GeoJSON layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#class:GeoJSONLayer#1 hash: 38e20ad9c023b54d -->

```razor
<MapView Longitude="-150" Latitude="30" Zoom="2">
    <Map>
        <GeoJSONLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson"
                      Copyright="USGS Earthquakes" />
    </Map>
</MapView>
```

## GeoJSON layer from inline content

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#class:GeoJSONLayer#2 hash: 64981f98949cc444 -->

```razor
@* ArcGIS wraps the collection in a Blob and hands its object URL to the layer; GeoBlazor reads the JSON text itself. *@
<MapView Longitude="100.5" Latitude="0.5" Zoom="6">
    <Map>
        <GeoJSONLayer SourceJSON="@GeoJson" />
    </Map>
</MapView>

@code {
    // A FeatureCollection with one polygon and two properties.
    private const string GeoJson =
        "{\"type\":\"FeatureCollection\",\"features\":[{\"type\":\"Feature\",\"id\":1,"
        + "\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[100.0,0.0],[101.0,0.0],"
        + "[101.0,1.0],[100.0,1.0],[100.0,0.0]]]},"
        + "\"properties\":{\"type\":\"single\",\"recordedDate\":\"2018-02-07T22:45:00-08:00\"}}]}";
}
```

## Refresh the layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#method:Refresh#1 hash: 217e950ae82c1392 -->

```csharp
var layer = new GeoJSONLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson");

// Ask the feed for a different set of records, then re-fetch.
layer.CustomParameters = new Dictionary<string, object> { ["limit"] = 10 };

// ArcGIS: geojsonLayer.refresh(); GeoBlazor awaits the same call.
await layer.Refresh();
```

## Time info

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#parameter:TimeInfo#1 hash: b1b8da45621abc54 -->

```csharp
// TimeInfo carries init-only properties, so this layer is built in C# rather than in markup.
var layer = new GeoJSONLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson")
{
    Fields =
    [
        new Field { Name = "mag", Type = FieldType.Double },
        new Field { Name = "place", Type = FieldType.String },
        new Field { Name = "time", Type = FieldType.Date },
        new Field { Name = "depth", Type = FieldType.Double }
    ],
    // The layer's full time extent is calculated from the start and end date fields.
    TimeInfo = new TimeInfo { StartField = "time" }
};
```

## Requested fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:OutFields#2 hash: 08e9945458c1a291 -->

```csharp
var layer = new GeoJSONLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson");

// The requested fields also join FeatureLayerView.availableFields, along with the rendering and
// labeling fields, so client-side filtering and querying can use them.
layer.OutFields = ["NAME", "POP_2010", "FIPS", "AREA"];
```

## Custom parameters

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:CustomParameters#1 hash: 2c840a6d1cc399b9 -->

```csharp
// The USGS event service reads these as query parameters on the request: the three magnitude 8
// and above earthquakes since 1900, largest first.
var geoJsonLayer = new GeoJSONLayer
{
    Url = "https://earthquake.usgs.gov/fdsnws/event/1/query",
    CustomParameters = new Dictionary<string, object>
    {
        ["format"] = "geojson",
        ["starttime"] = "1900-01-01",
        ["endtime"] = "2021-01-01",
        ["minmagnitude"] = "8",
        ["orderby"] = "magnitude",
        ["limit"] = "3"
    }
};
```

## Apply edits

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#parameter:ApplyEdits.Edits#1 hash: 303778c0ef5fd7b5 -->

```csharp
var geoJSONLayer = new GeoJSONLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson");

var addFeature = new Graphic(new Point(x: -117.1957, y: 34.0561),
    attributes: new AttributesDictionary(new Dictionary<string, object?>
    {
        ["Description"] = "This is the description",
        ["Address"] = "380 New York St",
        ["Report_Date"] = DateTime.UtcNow
    }));

var edits = new EditingEdits
{
    AddFeatures = [addFeature],
    DeleteFeatures = new FeatureIdentifier[] { new() { ObjectId = 467 } }
};

// ArcGIS: geoJSONLayer.applyEdits(edits).then(…). GeoBlazor awaits the same call.
EditsResult? result = await geoJSONLayer.ApplyEdits(edits);
```

## Definition expression

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:DefinitionExpression#1 hash: 46269af93f1cdf3d -->

```razor
@* Only earthquakes of magnitude 5.0 and greater reach the layer. *@
<GeoJSONLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson"
              DefinitionExpression="mag >= 5" />
```

## Spatial reference

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:SpatialReference#1 hash: 4cd436baee22a8c7 -->

```razor
@* A GeoJSON file in a projected coordinate system needs its wkid, so the layer reprojects on the client. *@
<GeoJSONLayer Url="example.geojson">
    <SpatialReference Wkid="5936" />
</GeoJSONLayer>
```

## Layer from a GeoJSON feed

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:Url#1 hash: 60456ff5f77c3539 -->

```razor
<MapView Longitude="-150" Latitude="30" Zoom="2">
    <Map>
        @* The USGS feed publishes one GeoJSON FeatureCollection for the last month. *@
        <GeoJSONLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson" />
    </Map>
</MapView>
```

## Layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:PortalItem#1 hash: 747859d57e597331 -->

```razor
@* The portal item holds the GeoJSON file, so it replaces the layer's url. *@
<GeoJSONLayer>
    <PortalItem PortalItemId="81e769cd7031482797e1b0768f23c7e1" />
</GeoJSONLayer>
```

## Query capabilities and statistics

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:Capabilities#1 hash: bbbf9a6fb66e4aea -->

```csharp
var layer = new GeoJSONLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson");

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
    Console.WriteLine(results?.Features?.FirstOrDefault()?.Attributes["Pop_2015_sum"]);
}
```

## Field schema

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:Fields#1 hash: cfdc663186f367b6 -->

```razor
@* A GeoJSON feed carries no schema of its own, so the layer declares the fields its properties map to. *@
<GeoJSONLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson">
    <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
    <Field Name="description" Alias="Description" Type="FieldType.String" />
    <Field Name="title" Alias="Title" Type="FieldType.String" />
</GeoJSONLayer>
```

## Time offset

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:TimeOffset#1 hash: d45148ea3ed56e67 -->

```csharp
// ArcGIS writes the offset as { value: 4, unit: "years" }; GeoBlazor's TimeInterval is that pair,
// so the 2015 hurricane records draw as if they were 2019 records.
var layer = new GeoJSONLayer
{
    Url = "hurricanes-and-storms-2015.geojson",
    TimeInfo = new TimeInfo { StartField = "ISO_time" },
    TimeOffset = new TimeInterval(TemporalTime.Years, 4)
};
```

## Labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer#property:LabelingInfo#1 hash: d8f484e94c159a55 -->

```razor
<GeoJSONLayer Url="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson">
    @* ArcGIS assigns labelingInfo = [labelClass]; GeoBlazor renders the LabelClass as a child. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
            <MapFont Size="10" />
        </TextSymbol>
    </LabelClass>
</GeoJSONLayer>
```
