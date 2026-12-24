## Feature layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#1 hash: 6be3f266a58c7845 -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        <Basemap>
            <BasemapStyle Name="BasemapStyleName.ArcgisTopographic" />
        </Basemap>
        @* The layer joins the map by rendering as a child of Map; no map.add() call is needed. *@
        <FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" />
    </Map>
</MapView>
```

## Non-spatial table

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#2 hash: 2d9e73347e74795c -->

```razor
@* ArcGIS adds a non-spatial table to map.tables; GeoBlazor's Map takes it as a Tables parameter. *@
<MapView Longitude="-122.4194" Latitude="37.7749" Zoom="12">
    <Map Tables="@_tables" />
</MapView>

@code {
    private readonly IReadOnlyList<Layer> _tables =
    [
        new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/SF311/FeatureServer/1")
    ];
}
```

## Feature layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#3 hash: 2e386e98b29b8147 -->

```razor
<MapView Longitude="-118.2437" Latitude="34.0522" Zoom="10">
    <Map>
        @* The portal item id replaces the service URL as the layer's source. *@
        <FeatureLayer>
            <PortalItem PortalItemId="8444e275037549c1acab02d2626daaee" />
        </FeatureLayer>
    </Map>
</MapView>
```

## Client-side feature collection

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#5 hash: c1f597edcddc598b -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        @* Source holds the graphics; the layer's own geometry type and fields describe them. *@
        <FeatureLayer Source="@_graphics"
                      ObjectIdField="ObjectID"
                      GeometryType="FeatureGeometryType.Point"
                      DateFieldsTimeZone="America/New_York">
            <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
            <Field Name="type" Alias="Type" Type="FieldType.String" />
            <Field Name="place" Alias="Place" Type="FieldType.String" />
            <Field Name="recordedDate" Alias="Recorded date" Type="FieldType.Date" />
            <SimpleRenderer>
                <SimpleMarkerSymbol Color="@(new MapColor(0, 122, 194))" />
            </SimpleRenderer>
        </FeatureLayer>
    </Map>
</MapView>

@code {
    private readonly List<Graphic> _graphics = [];
}
```

## Query every feature in the service

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#8 hash: 2d6e7472f534c3fe -->

```csharp
// ArcGIS: layer.queryFeatures().then(…). GeoBlazor awaits the same call and returns the FeatureSet.
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

FeatureSet? results = await layer.QueryFeatures();

foreach (Graphic feature in results?.Features ?? [])
{
    Console.WriteLine(feature.Attributes["STATE_NAME"]);
}
```

## Form template

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:FormTemplate#1 hash: 3ca40e7ef54614be -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    @* ArcGIS passes an array of FieldElement objects to the template; here they are children. *@
    <FormTemplate Title="Emergency information"
                  Description="In case of emergency, update any additional information needed">
        <FieldElement FieldName="firstname" Label="First name"
                      Description="First name of emergency contact" />
        <FieldElement FieldName="lastname" Label="Last name"
                      Description="Last name of emergency contact" />
    </FormTemplate>
</FeatureLayer>
```

## Labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:LabelingInfo#1 hash: c6349b099a0cc242 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldCountries/FeatureServer/0"
              LabelsVisible="true">
    @* ArcGIS assigns labelingInfo = [new LabelClass(…)]; GeoBlazor renders the LabelClass as a child. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
            <MapFont Size="10" />
        </TextSymbol>
    </LabelClass>
</FeatureLayer>
```

## Query attachments

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#method:QueryAttachments#1 hash: d5368bad9ba05ed6 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

ObjectId[]? objectIds = await layer.QueryObjectIds();

var attachmentQuery = new AttachmentQuery
{
    ObjectIds = objectIds,
    Where = "OBJECTID < 735",
    AttachmentTypes = ["image/jpeg"]
};

// ArcGIS: layer.queryAttachments(attachmentQuery).then(…). GeoBlazor awaits the same call.
Dictionary<string, AttachmentInfo[]>? attachments = await layer.QueryAttachments(attachmentQuery);

foreach ((string objectId, AttachmentInfo[] infos) in attachments ?? [])
{
    foreach (AttachmentInfo info in infos)
    {
        Console.WriteLine($"{objectId}: {info.Name} ({info.Size} bytes) {info.Url}");
    }
}
```

## Refresh interval

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:RefreshInterval#1 hash: a3a4f33e0e6ad1e6 -->

```razor
@* A refresh interval of 1 means the layer re-queries the service every minute. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3"
              RefreshInterval="1" />
```

## Top features extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:QueryTopFeaturesExtent.Options#1 hash: 0b9eb1b067d3b831 -->

```csharp
// The three highest-magnitude earthquakes in each region.
var query = new TopFeaturesQuery
{
    Where = "mag >= 6",
    Geometry = new Extent(xmin: -180, ymin: -90, xmax: 180, ymax: 90),
    TopFilter = new TopFilter
    {
        TopCount = 3,
        GroupByFields = ["region"],
        OrderByFields = ["mag DESC"]
    }
};

// ArcGIS: featureLayer.queryTopFeaturesExtent(query).then(…). GeoBlazor awaits the same call.
ExtentQueryResult? result = await featureLayer.QueryTopFeaturesExtent(query);

Console.WriteLine($"{result?.Count} top features");
```

## Top feature count

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:QueryTopFeatureCount.Options#1 hash: 0f2bfe6ad0b0dbe2 -->

```csharp
// How many features have the most sales in each region.
var query = new TopFeaturesQuery
{
    TopFilter = new TopFilter
    {
        TopCount = 1,
        GroupByFields = ["Region"],
        OrderByFields = ["Sales DESC"]
    }
};

// ArcGIS: featureLayer.queryTopFeatureCount(query).then(…). GeoBlazor awaits the same call.
int? count = await featureLayer.QueryTopFeatureCount(query);
```

## Layer from features in memory

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:Source#1 hash: 111d211130f98ea5 -->

```csharp
// The layer infers geometryType and spatialReference from the first source feature with a geometry.
var layer = new FeatureLayer
{
    ObjectIdField = "ObjectID",
    Source =
    [
        new Graphic(new Point(x: -100, y: 38),
            attributes: new AttributesDictionary(new Dictionary<string, object?>
            {
                ["ObjectID"] = 1,
                ["DepArpt"] = "KATL",
                ["MsgTime"] = DateTime.UtcNow,
                ["FltId"] = "UAL1"
            }))
    ]
};
```

## Publishing status

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:PublishingInfo#1 hash: 13d08906232ed040 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await layer.Load();

// ArcGIS watches publishingInfo.updating with when(); GeoBlazor reads the record after the load.
PublishingInfo? publishing = await layer.GetPublishingInfo();

switch (publishing?.Status)
{
    case PublishStatus.Unknown:
        Console.WriteLine("The layer's publishing status is unknown at this point");

        break;
    case PublishStatus.Unavailable:
        Console.WriteLine("The layer doesn't provide publishing information");

        break;
    case PublishStatus.Publishing:
        Console.WriteLine("Layer is publishing");

        break;
    case PublishStatus.Published:
        Console.WriteLine($"Layer is published at {layer.Url}");

        break;
}
```

## Dynamic data source

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:DynamicDataSource#1 hash: 26c50f8c8be99fdc -->

```csharp
// The join combines the map layer's states with the ancestry table in a file geodatabase workspace.
var layer = new FeatureLayer
{
    Url = "https://sampleserver6.arcgisonline.com/arcgis/rest/services/AGP/Census/MapServer",
    Title = "United States Population",
    DynamicDataSource = new DynamicDataLayer(new JoinTableDataSource
    {
        LeftTableSource = new DynamicMapLayer { MapLayerId = 3 },
        RightTableSource = new DynamicDataLayer(new TableDataSource
        {
            WorkspaceId = "CensusFileGDBWorkspaceID",
            DataSourceName = "ancestry"
        }),
        LeftTableKey = "STATE_NAME",
        RightTableKey = "State",
        JoinType = DynamicJoinType.LeftOuterJoin
    })
};
```

## Apply edits

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:ApplyEdits.Options#1 hash: 30a04213638f35eb -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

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
    // ArcGIS deletes by objectId or globalId; GeoBlazor deletes by the same feature identifiers.
    DeleteFeatures = new FeatureIdentifier[] { new() { ObjectId = 467 }, new() { ObjectId = 500 } }
};

// ArcGIS: featureLayer.applyEdits(edits).then(…). GeoBlazor awaits the same call.
EditsResult result = await layer.ApplyEdits(edits);
```

## Reload the layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:Reloading#1 hash: 4ad9b648dd3a8a59 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// ArcGIS waits on reactiveUtils for !layer.reloading. GeoBlazor's Reload already awaits the
// layer reaching a stable state, so no watcher is needed.
await layer.Reload();
```

## Table from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#4 hash: 4f7959b222f47e8a -->

```razor
@* ArcGIS loads the table and then pushes it into map.tables. GeoBlazor passes tables to the map
   as a parameter, so the table is declared once and lands in the table collection. *@
<MapView Longitude="-118.2437" Latitude="34.0522" Zoom="10">
    <Map Tables="@_tables" />
</MapView>

@code {
    private readonly IReadOnlyList<Layer> _tables =
    [
        new FeatureLayer
        {
            PortalItem = new PortalItem { PortalItemId = "123f4410054b43d7a0bacc1533ceb8dc" }
        }
    ];
}
```

## Top object ids

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:QueryTopObjectIds.Options#1 hash: 51ec54b809ba36c7 -->

```csharp
// Object ids of the top three earthquakes in each region, among those at magnitude 6 or above.
var query = new TopFeaturesQuery
{
    Where = "mag >= 6",
    TopFilter = new TopFilter
    {
        TopCount = 3,
        GroupByFields = ["region"],
        OrderByFields = ["mag DESC"]
    }
};

// ArcGIS: featureLayer.queryTopObjectIds(query).then(…). GeoBlazor awaits the same call.
ObjectId[]? objectIds = await featureLayer.QueryTopObjectIds(query);
```

## Field schema

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:Fields#1 hash: 71ce9260d5b91b1d -->

```razor
@* geometryType and spatialReference are inferred from the first source feature with a geometry. *@
<FeatureLayer Source="@_graphics" ObjectIdField="ObjectID">
    <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
    <Field Name="description" Alias="Description" Type="FieldType.String" />
    <Field Name="title" Alias="Title" Type="FieldType.String" />
</FeatureLayer>

@code {
    private readonly List<Graphic> _graphics = [];
}
```

## Requested fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:OutFields#2 hash: 8642e570dddc091b -->

```csharp
var fl = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// The requested fields also join FeatureLayerView.availableFields, along with the rendering and
// labeling fields, so client-side filtering and querying can use them.
fl.OutFields = ["NAME", "POP_2010", "FIPS", "AREA"];
```

## Time series fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:DataSeriesInfos#1 hash: 8b0238c3764c34ff -->

```csharp
var layer = new FeatureLayer();

// One mapping per decade field; the remaining decades follow the same shape.
layer.DataSeriesInfos =
[
    new TimeSeriesInfo(
        Name: "ts0",
        Title: "U.S. National Park Annual Visitation Numbers (10 year increments, 1910-2020)",
        FieldTimeMappings:
        [
            new TimeSeriesFieldTimeMapping { FieldName = "F1910", TimeValue = "1910" },
            new TimeSeriesFieldTimeMapping { FieldName = "F1920", TimeValue = "1920" },
            new TimeSeriesFieldTimeMapping { FieldName = "F1930", TimeValue = "1930" },
            new TimeSeriesFieldTimeMapping { FieldName = "F1940", TimeValue = "1940" }
        ],
        TimeInterval: 1,
        TimeValueUnits: TimeSeriesInfoTimeValueUnit.Years,
        TimeIntervalUnits: TimeSeriesInfoTimeIntervalUnit.Decades,
        TimeExtent: new TimeExtent(new DateTime(1910, 1, 1), new DateTime(2020, 1, 1)))
];
```

## Fields on a layer from a web map

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:OutFields#3 hash: a204ea778a9b9bbd -->

```razor
<MapView>
    <WebMap @ref="_webMap">
        <PortalItem PortalItemId="f2e9b762544945f390ca4ac3671cfa72" />
    </WebMap>
</MapView>

@code {
    private WebMap? _webMap;

    // ArcGIS: webmap.when(() => { layer = webmap.layers.at(1); layer.outFields = ["*"]; }).
    // GeoBlazor awaits the web map's load, then reads its layers back.
    private async Task SetOutFieldsAsync()
    {
        if (_webMap is null)
        {
            return;
        }

        await _webMap.Load();

        IReadOnlyList<Layer>? layers = await _webMap.GetLayers();

        if (layers?.ElementAtOrDefault(1) is FeatureLayer layer)
        {
            layer.OutFields = ["*"];
        }
    }
}
```

## Add an attachment

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:AddAttachment.Options#1 hash: a40b9599d6c7b9e5 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

// ArcGIS builds a FormData from the file input form. GeoBlazor takes the file input's
// ElementReference, plus the graphic a hit test returned for the feature the user clicked.
FeatureEditResult? result = await layer.AddAttachment(feature, fileInput);

Console.WriteLine(result is null ? "Attachment failed" : "Attachment added");
```

## Empty non-spatial layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#class:FeatureLayer#6 hash: a726a7545076dfcd -->

```csharp
// A null geometry type is what makes the layer non-spatial: it loads as a table.
var layer = new FeatureLayer
{
    Source = [],
    ObjectIdField = "OBJECTID",
    GeometryType = null,
    Fields =
    [
        new Field { Name = "OBJECTID", Type = FieldType.Oid },
        new Field { Name = "type", Type = FieldType.String }
    ]
};

await layer.Load();
Console.WriteLine($"Is this a table? {await layer.GetIsTable()}");
```

## Empty source

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:Source#2 hash: aa13fff534d4f054 -->

```csharp
// An empty source array is valid: the fields alone describe the schema.
var layer = new FeatureLayer
{
    Source = [],
    ObjectIdField = "OBJECTID",
    GeometryType = null,
    Fields = [new Field { Name = "OBJECTID", Type = FieldType.Oid }]
};

await layer.Load();
bool? isTable = await layer.GetIsTable();
Console.WriteLine($"Is this a table? {isTable}");
```

## Related features

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:QueryRelatedFeatures.Options#1 hash: c9daead571238f2f -->

```csharp
var query = new RelationshipQuery
{
    OutFields = ["*"],
    // The relationship id comes from the feature service layer's REST directory.
    RelationshipId = 0,
    ObjectIds = [new ObjectId(385), new ObjectId(416)]
};

// ArcGIS: layer.queryRelatedFeatures(query).then(…). GeoBlazor awaits the same call and returns
// the feature sets keyed by source object id.
Dictionary<string, FeatureSet>? related = await layer.QueryRelatedFeatures(query);

foreach ((string objectId, FeatureSet featureSet) in related ?? [])
{
    Console.WriteLine($"Relationship for feature {objectId}");

    foreach (Graphic feature in featureSet.Features ?? [])
    {
        Console.WriteLine(feature.Attributes["OBJECTID"]);
    }
}
```

## Top features

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:QueryTopFeatures.Options#1 hash: db3c9ad2c8730d59 -->

```csharp
// The most visited national park in each state, ordered by the number of visits.
var query = new TopFeaturesQuery
{
    OutFields = ["State", "TOTAL", "Park"],
    TopFilter = new TopFilter
    {
        TopCount = 1,
        GroupByFields = ["State"],
        OrderByFields = ["TOTAL DESC"]
    }
};

// ArcGIS: featureLayer.queryTopFeatures(query).then(…). GeoBlazor awaits the same call.
FeatureSet? parks = await featureLayer.QueryTopFeatures(query);
```

## Every field from the service

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#property:OutFields#1 hash: e68c194b636c3712 -->

```csharp
// "*" includes every field the service publishes.
var fl = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3")
{
    OutFields = ["*"]
};
```

## Related feature count

<!-- key: dymaptic.GeoBlazor.Components.Layers.FeatureLayer#parameter:QueryRelatedFeaturesCount.Options#1 hash: fd2dfd4e81dca5e4 -->

```csharp
var query = new RelationshipQuery
{
    OutFields = ["*"],
    RelationshipId = 0,
    ObjectIds = [new ObjectId(385), new ObjectId(416)]
};

// ArcGIS: layer.queryRelatedFeaturesCount(query).then(…). GeoBlazor awaits the same call and
// returns a count per source object id, for example { "385": 91, "416": 23 }.
Dictionary<string, int>? counts = await layer.QueryRelatedFeaturesCount(query);

foreach ((string objectId, int count) in counts ?? [])
{
    Console.WriteLine($"{objectId}: {count} related features");
}
```
