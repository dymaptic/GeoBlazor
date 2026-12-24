## Layer view created

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#event:LayerViewCreate#1 hash: 38871e24d65de30f -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0"
              OnLayerViewCreate="OnLayerViewCreate" />

@code {
    private LayerView? _layerView;

    private void OnLayerViewCreate(LayerViewCreateEvent createEvent)
    {
        // The LayerView this layer rendered in the enclosing view.
        _layerView = createEvent.LayerView;
    }
}
```

## Layer view create error

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#event:LayerViewCreateError#1 hash: f6993cf3ec0fb7fa -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0"
              OnLayerViewCreateError="OnLayerViewCreateError" />

@code {
    private void OnLayerViewCreateError(LayerViewCreateErrorEvent createEvent)
    {
        // Fires when the view cannot create a LayerView for this layer.
        Console.Error.WriteLine($"LayerView failed to create for layer {createEvent.Layer.Id}: {createEvent.Error}");
    }
}
```

## Refresh

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#event:Refresh#1 hash: 16da233f6d24597e -->

```razor
<FeatureLayer @ref="_layer"
              Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0"
              OnRefresh="OnRefresh" />

@code {
    private FeatureLayer? _layer;

    private async Task OnRefresh(RefreshEvent refreshEvent)
    {
        // Only a data change makes the object ids worth re-querying.
        if (refreshEvent.DataChanged != true || _layer is null)
        {
            return;
        }

        ObjectId[]? objectIds = await _layer.QueryObjectIds();

        var attachmentQuery = new AttachmentQuery
        {
            ObjectIds = objectIds,
            AttachmentTypes = ["image/jpeg"]
        };

        Dictionary<string, AttachmentInfo[]>? attachments = await _layer.QueryAttachments(attachmentQuery);

        foreach ((string objectId, AttachmentInfo[] infos) in attachments ?? [])
        {
            Console.WriteLine($"{objectId}: {infos.Length} attachments");
        }
    }
}
```

## Edits

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#event:Edits#1 hash: f12752a16885ab72 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0"
              OnEdits="OnEdits" />

@code {
    private void OnEdits(EditsResultEvent editsEvent)
    {
        // Fires after ApplyEdits completes successfully.
        foreach (FeatureEditResult result in editsEvent.AddedFeatures)
        {
            Console.WriteLine($"Added feature {result.ObjectId}");
        }
    }
}
```

## Annotation feature layer from a URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#class:AnnotationFeatureLayer#1 hash: 17b53620aaf2b80e -->

```razor
<MapView Longitude="-87.6298" Latitude="41.8781" Zoom="12">
    <Map>
        @* Rendering the layer as a child of Map adds it; no map.add() call is needed. *@
        <AnnotationFeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/RiversAnnotation/FeatureServer/0" />
    </Map>
</MapView>
```

## API key

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:ApiKey#1 hash: d17da9780f8db370 -->

```razor
@* ArcGIS: featureLayer.apiKey = "YOUR_API_KEY". GeoBlazor sets the same value as a layer parameter. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Protected/FeatureServer/0"
              ApiKey="YOUR_API_KEY" />
```

## Capabilities

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Capabilities#1 hash: fefb6ca48f2ea67b -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await layer.Load();

// ArcGIS reads layer.capabilities.operations.supportsAdd after load; GeoBlazor exposes the same tree.
if (layer.Capabilities?.Operations?.SupportsAdd == true)
{
    // New features can be created in this layer, so an editing UI is worth showing.
    Console.WriteLine("The layer accepts new features.");
}
```

## Custom parameters

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:CustomParameters#1 hash: 8a9431cdccbac22d -->

```csharp
var layer = new MapImageLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer");

// ArcGIS: customParameters: { "key": "my-special-key" }. GeoBlazor takes the same dictionary.
layer.CustomParameters = new Dictionary<string, object> { ["key"] = "my-special-key" };
```

## Date fields time zone

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:DateFieldsTimeZone#1 hash: 0ca2de1c10dc0ca6 -->

```razor
@* A layer built from a client-side source describes its own fields, including the date field's zone. *@
<FeatureLayer Source="@_graphics"
              ObjectIdField="ObjectID"
              GeometryType="FeatureGeometryType.Point"
              DateFieldsTimeZone="America/New_York">
    <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
    <Field Name="type" Alias="Type" Type="FieldType.String" />
    <Field Name="recordedDate" Alias="recordedDate" Type="FieldType.Date" />
</FeatureLayer>

@code {
    private readonly List<Graphic> _graphics = [];
}
```

## Dates in an unknown time zone

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:DatesInUnknownTimezone#1 hash: 86001080e34a3c83 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Earthquakes/FeatureServer/0");

await layer.Load();

// ArcGIS: layer.datesInUnknownTimezone ? new Date(Date.UTC(2020, 0, 1)) : new Date(2020, 0, 1).
// A service with no time zone needs the dates built in UTC or the extent shifts by the local offset.
DateTime start = layer.DatesInUnknownTimezone == true
    ? new DateTime(2020, 1, 1, 0, 0, 0, DateTimeKind.Utc)
    : new DateTime(2020, 1, 1);

layer.TimeExtent = new TimeExtent { Start = start, End = start.AddYears(1) };
```

## Definition expression in the constructor

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:DefinitionExpression#1 hash: 63b1cb8a2945d410 -->

```razor
@* Only trees whose scientific name is Ulmus pumila are drawn. *@
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Landscape_Trees/FeatureServer/0"
              DefinitionExpression="Sci_Name = 'Ulmus pumila'" />
```

## Definition expression after load

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:DefinitionExpression#2 hash: e4c4fd1dd36b8288 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Landscape_Trees/FeatureServer/0");

// ArcGIS: layer.definitionExpression = "HEIGHT > 50". GeoBlazor has the property and an awaited setter
// that also pushes the change to the JavaScript layer.
layer.DefinitionExpression = "HEIGHT > 50";
await layer.SetDefinitionExpression("HEIGHT > 50");
```

## Effect at all scales

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Effect#1 hash: ecabb1f43356a2f3 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

// The order matters: brightness first, then hue-rotate, then contrast.
// The Effect record converts the CSS filter string implicitly.
layer.Effect = "brightness(5) hue-rotate(270deg) contrast(200%)";
```

## Scale-dependent effect

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Effect#2 hash: 79cf5ded17bc98b0 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

// ArcGIS assigns an array of { scale, value } objects; GeoBlazor takes EffectItem records.
layer.Effect = new Effect(
[
    new EffectItem("drop-shadow(3px, 3px, 4px)", 36978595),
    new EffectItem("drop-shadow(2px, 2px, 3px)", 18489297),
    new EffectItem("drop-shadow(1px, 1px, 2px)", 4622324)
]);
```

## Effective unique id fields

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:EffectiveUniqueIdFields#1 hash: a3dad7ee477f6a88 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await layer.Load();

// The unique id fields the layer actually uses, after the service's defaults are applied.
Query query = (await layer.CreateQuery())!;
query.OutFields = layer.EffectiveUniqueIdFields;
```

## Field index lookup

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:FieldsIndex#1 hash: 419717a1c58a4035 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await layer.Load();

// ArcGIS: layer.fieldsIndex.get("someField"). The lookup ignores case, and GeoBlazor awaits it.
object? field = await layer.FieldsIndex!.Get("someField");
Console.WriteLine(field);
```

## Sublayer for a subtype code

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:FindSublayerForSubtypeCode.SubtypeCode#1 hash: ac66c9f41059eb98 -->

```csharp
var layer = new AnnotationFeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/RiversAnnotation/FeatureServer/0");

// ArcGIS: annotationFeatureLayer.findSublayerForSubtypeCode(5). GeoBlazor awaits the same lookup.
AnnotationFeatureSublayer? sublayer = await layer.FindSublayerForSubtypeCode(5);

if (sublayer is not null)
{
    sublayer.Visible = true;
    await sublayer.SetVisible(true);
}
```

## Field domain

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:GetFieldDomain.Options#1 hash: b4e0854650d5e7e4 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

FeatureSet? results = await layer.QueryFeatures();
Graphic? first = results?.Features?.FirstOrDefault();

// ArcGIS: layer.getFieldDomain("Height", { feature: results.features[0] }).
// The domain depends on the feature, so pass the one whose type the field is being read from.
IDomainUnion? domain = await layer.GetFieldDomain("Height", first);

Console.WriteLine(domain);
```

## Layer index in a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:LayerIndex#1 hash: bb5eb503390a2ba8 -->

```razor
<FeatureLayer LayerIndex="2">
    @* layerId 2 loads the third layer of the feature service the portal item points at. *@
    <PortalItem PortalItemId="8d26f04f31f642b6828b7023b84c2188" />
</FeatureLayer>
```

## Layer index defaults to zero

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:LayerIndex#2 hash: 9151a59d6dd238cd -->

```csharp
// With no layer index, the first layer in the portal item (index 0) is returned.
var layer = new FeatureLayer
{
    PortalItem = new PortalItem { PortalItemId = "8d26f04f31f642b6828b7023b84c2188" }
};
```

## Layer index with a service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:LayerIndex#3 hash: b5ac1f3f853ba872 -->

```csharp
// The URL may stop at the service root; the layer index then picks the layer inside it.
var layer = new FeatureLayer(
    "http://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/MonterreyBayCanyon_WFL/FeatureServer")
{
    LayerIndex = 2
};
```

## Layer index in the URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:LayerIndex#4 hash: c8b0d097210a3776 -->

```csharp
// The trailing /2 in the URL names the same layer the previous snippet selects with LayerIndex.
var layer = new FeatureLayer(
    "http://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/MonterreyBayCanyon_WFL/FeatureServer/2");
```

## Maximum scale

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:MaxScale#1 hash: 832d117bec2af712 -->

```razor
@* The layer is hidden once the view zooms in past a scale of 1:1,000. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" MaxScale="1000" />
```

## No maximum scale

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:MaxScale#2 hash: e51ec0ac95c62ff8 -->

```razor
@* A maximum scale of 0 leaves the layer's visibility unrestricted when zooming in. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" MaxScale="0" />
```

## Minimum scale

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:MinScale#1 hash: a670b10e08ff07b1 -->

```razor
@* The layer is hidden once the view zooms out past a scale of 1:3,000,000. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" MinScale="3000000" />
```

## No minimum scale

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:MinScale#2 hash: 36416ece331fba8a -->

```razor
@* A minimum scale of 0 leaves the layer's visibility unrestricted when zooming out. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3" MinScale="0" />
```

## Object id field

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:ObjectIdField#1 hash: 57165e39922a30f1 -->

```razor
@* A client-side layer names the field that supplies its object ids. *@
<FeatureLayer Source="@_graphics"
              ObjectIdField="ObjectID"
              GeometryType="FeatureGeometryType.Point">
    <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
</FeatureLayer>

@code {
    private readonly List<Graphic> _graphics = [];
}
```

## Out fields, all

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:OutFields#1 hash: 4be131fd88438a06 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// The asterisk includes every field from the service in the layer.
layer.OutFields = ["*"];
```

## Out fields, a subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:OutFields#2 hash: d2fd38810ea7dbe8 -->

```csharp
var layer = new AnnotationFeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/RiversAnnotation/FeatureServer/0");

// These fields become available on the layer view for client-side filters and queries.
layer.OutFields = ["NAME", "POP_2010", "FIPS", "AREA"];
```

## Layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:PortalItem#1 hash: 517236f8745aa643 -->

```razor
<FeatureLayer>
    @* The portal item id replaces the service URL as the layer's source; the first layer is used. *@
    <PortalItem PortalItemId="caa9bd9da1f4487cb4989824053bb847" />
</FeatureLayer>
```

## Portal item and layer index

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:PortalItem#2 hash: 2053a8a002cc80d0 -->

```razor
@* ArcGIS points esriConfig.portalUrl at an on-premise portal; GeoBlazor's Portal takes the url instead. *@
<FeatureLayer LayerIndex="2">
    <PortalItem PortalItemId="8d26f04f31f642b6828b7023b84c2188">
        <Portal Url="https://myHostName.esri.com/arcgis" />
    </PortalItem>
</FeatureLayer>
```

## Portal item with a portal URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:PortalItem#3 hash: d2fbcfd8a0906fc1 -->

```razor
@* A GeoJSON file published as a portal item; the Portal child overrides the default portal. *@
<GeoJSONLayer>
    <PortalItem PortalItemId="81e769cd7031482797e1b0768f23c7e1">
        <Portal Url="https://jsapi.maps.arcgis.com/" />
    </PortalItem>
</GeoJSONLayer>
```

## Table from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:PortalItem#4 hash: 84be46968322ef3d -->

```razor
@* ArcGIS loads the table and pushes it into map.tables; GeoBlazor's Map takes it as a Tables parameter. *@
<MapView Longitude="-122.4194" Latitude="37.7749" Zoom="12">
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

## Portal item with an API key

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:PortalItem#5 hash: c91f002bf6f459ff -->

```razor
<FeatureLayer>
    @* The key on the portal item reaches a secure item without a sign-in. *@
    <PortalItem PortalItemId="caa9bd9da1f4487cb4989824053bb847" ApiKey="APIKEY" />
</FeatureLayer>
```

## Query extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryExtent.Options#1 hash: 69058af0c22c2504 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// ArcGIS: layer.queryExtent().then(result => view.goTo(result.extent)).
// GeoBlazor awaits the call and returns the extent together with the feature count.
ExtentQueryResult? result = await layer.QueryExtent();

Console.WriteLine($"{result?.Count} features within {result?.Extent}");
```

## Query extent with a filter

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryExtent.Options#2 hash: bc6e065b42d9c976 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");
var query = new Query { Where = "region = 'Southern California'" };

ExtentQueryResult? result = await layer.QueryExtent(query);
Console.WriteLine($"Extent of the matching features: {result?.Extent}");
```

## Query feature count

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryFeatureCount.Options#1 hash: 15b4b30a87301789 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// ArcGIS: layer.queryFeatureCount().then(count => …). GeoBlazor awaits the same call.
int? count = await layer.QueryFeatureCount();
Console.WriteLine(count);
```

## Query feature count with a filter

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryFeatureCount.Options#2 hash: 2e94e02f474ae65f -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");
var query = new Query { Where = "region = 'Southern California'" };

int? featureCount = await layer.QueryFeatureCount(query);
Console.WriteLine($"{featureCount} features match the query");
```

## Query features

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryFeatures.Options#1 hash: a239f5a2459e8b06 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// Every feature that survives the layer's definition expression comes back as a graphic.
FeatureSet? results = await layer.QueryFeatures();
Console.WriteLine($"{results?.Features?.Count} features");
```

## Query features with a query object

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryFeatures.Options#2 hash: 5fbdc37de9670cfa -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

var query = new Query
{
    Where = "STATE_NAME = 'Washington'",
    OutSpatialReference = new SpatialReference { Wkid = 102100 },
    ReturnGeometry = true,
    OutFields = ["CITY_NAME"]
};

FeatureSet? results = await layer.QueryFeatures(query);
Console.WriteLine($"{results?.Features?.Count} cities");
```

## Query features from the layer's own query

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryFeatures.Options#3 hash: 36ce280ac5ce62ce -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

// CreateQuery prefills the query from the layer's current configuration.
Query queryParams = (await layer.CreateQuery())!;
queryParams.Geometry = new Extent(-13624000, -13668000, 4561000, 4550000);

// Add to the layer's own definition expression rather than replacing it.
queryParams.Where = $"{queryParams.Where} AND TYPE = 'Extreme'".TrimStart();

FeatureSet? results = await layer.QueryFeatures(queryParams);
```

## Query features with attributes only

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryFeatures.Options#4 hash: d2442f3b5bc07fc1 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// Returning attributes only is cheaper than pulling geometry for every feature.
var query = new Query
{
    Where = "1=1",
    ReturnGeometry = false,
    OutFields = ["State_Name", "City_Name", "pop2010"]
};

FeatureSet? results = await layer.QueryFeatures(query);
```

## Query object ids

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryObjectIds.Options#1 hash: aa684a663809693d -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");

// Each object id is an identifier of one feature the layer draws.
ObjectId[]? objectIds = await layer.QueryObjectIds();
Console.WriteLine($"{objectIds?.Length ?? 0} features");
```

## Query object ids with a filter

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#parameter:QueryObjectIds.Options#2 hash: b737ffb253d7b885 -->

```csharp
var layer = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3");
var query = new Query { Where = "SUB_REGION = 'Pacific'" };

ObjectId[]? ids = await layer.QueryObjectIds(query);
Console.WriteLine($"{ids?.Length ?? 0} Pacific features");
```

## Refresh event with a requery

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#event:Refresh#2 hash: be1f0cd6669dfee5 -->

```razor
<FeatureLayer @ref="_layer"
              Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0"
              RefreshInterval="1"
              OnRefresh="OnRefresh" />

@code {
    private FeatureLayer? _layer;

    private async Task OnRefresh(RefreshEvent refreshEvent)
    {
        // Only a data change makes the completed features worth re-querying.
        if (refreshEvent.DataChanged != true || _layer is null)
        {
            return;
        }

        Query query = (await _layer.CreateQuery())!;
        query.Where = "Status = 'Completed'";

        ObjectId[]? objectIds = await _layer.QueryObjectIds(query);
        Console.WriteLine($"{objectIds?.Length ?? 0} completed features");
    }
}
```

## Refresh interval

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:RefreshInterval#1 hash: 6e91edeb9098b832 -->

```razor
@* A refresh interval of 1 re-queries the service once a minute. *@
<FeatureLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/3"
              RefreshInterval="1" />
```

## Relationships

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Relationships#1 hash: c7a992f48ae09384 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await layer.Load();

// Relationships describe the related tables the service publishes for this layer.
foreach (LayerRelationship relationship in layer.Relationships ?? [])
{
    Console.WriteLine($"id: {relationship.LayerRelationshipId}");
    Console.WriteLine($"cardinality: {relationship.Cardinality}");
    Console.WriteLine($"key field: {relationship.KeyField}");
    Console.WriteLine($"name: {relationship.Name}");
    Console.WriteLine($"related table id: {relationship.RelatedTableId}");
}
```

## Annotation sublayers

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Sublayers#1 hash: 44984f6e19b610c5 -->

```csharp
// ArcGIS: sublayers: [{ subtypeCode: 0, visible: true }] keeps only the first annotation sublayer visible.
var layer = new AnnotationFeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/RiversAnnotation/FeatureServer/0")
{
    Sublayers = [new AnnotationFeatureSublayer { SubtypeCode = 0, Visible = true }]
};
```

## Time extent precedence

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:TimeExtent#1 hash: 4cf9d7ad9fd6a3f1 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Earthquakes/FeatureServer/0");

// UseViewTime false makes the layer honor its own time extent and ignore the view's.
if (layer.UseViewTime != true)
{
    Console.WriteLine(layer.TimeExtent is null
        ? "The layer displays data within the view's time extent."
        : $"Current time extent: {layer.TimeExtent.Start} - {layer.TimeExtent.End}");
}
```

## Time extent with useViewTime off

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:TimeExtent#2 hash: c984343561de114c -->

```razor
@* With UseViewTime false the layer honors its own time extent and ignores the view's. *@
<ImageryLayer Url="https://sampleserver6.arcgisonline.com/arcgis/rest/services/ScientificData/SeaTemperature/ImageServer"
              UseViewTime="false"
              TimeExtent="@(new TimeExtent(new DateTime(2014, 5, 18), new DateTime(2014, 5, 19)))" />
```

## Time extent on the view and the layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:TimeExtent#3 hash: 403515def81d9f78 -->

```razor
@* The layer draws features inside the intersection of the two extents: 1976 through 1981 here. *@
<MapView Longitude="-96.5" Latitude="38" Zoom="4"
         TimeExtent="@(new TimeExtent(new DateTime(1976, 1, 1), new DateTime(2002, 1, 1)))">
    <Map>
        <FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Earthquakes/FeatureServer/0"
                      TimeExtent="@(new TimeExtent(new DateTime(1974, 1, 1), new DateTime(1981, 1, 1)))" />
    </Map>
</MapView>
```

## Time info

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:TimeInfo#1 hash: 1737842035ad8def -->

```csharp
// TimeInfo names the date fields; the layer calculates its full time extent from them,
// so a time slider needs no hand-built extent.
var layer = new GeoJSONLayer("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson")
{
    Copyright = "USGS Earthquakes",
    Fields =
    [
        new Field { Name = "mag", Type = FieldType.Double },
        new Field { Name = "place", Type = FieldType.String },
        new Field { Name = "time", Type = FieldType.Date },
        new Field { Name = "depth", Type = FieldType.Double }
    ],
    TimeInfo = new TimeInfo { StartField = "time" }
};
```

## Time offset

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:TimeOffset#1 hash: 03b49da199a2b8a3 -->

```csharp
// Hurricane tracks recorded in 2015 appear four years later, in 2019.
var layer = new CSVLayer("hurricanes-and-storms-2015.csv")
{
    TimeOffset = new TimeInterval { Value = 4, Unit = TemporalTime.Years },
    TimeInfo = new TimeInfo { StartField = "ISO_time" }
};
```

## Url of a hosted feature service

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Url#1 hash: aeb7caae866b0834 -->

```csharp
// A hosted feature service on ArcGIS Online. The trailing 0 selects the first layer of the service.
var layer = new FeatureLayer(
    "http://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/origins/FeatureServer/0");
```

## Url of a map service layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Url#2 hash: dc7f28bd514c7b89 -->

```csharp
// A layer of a Map Service on ArcGIS Server, rather than of a hosted feature service.
var layer = new FeatureLayer(
    "http://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer/2");
```

## Url of a non-spatial table

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Url#4 hash: 54fcd311a8f29914 -->

```csharp
// A non-spatial table in the San Francisco incidents service.
var table = new FeatureLayer("https://sampleserver6.arcgisonline.com/arcgis/rest/services/SF311/FeatureServer/1");

// A table has to load before it can be queried.
await table.Load();
```

## Use view time

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:UseViewTime#1 hash: 155d8498d249f2a8 -->

```csharp
if (layer.UseViewTime == true)
{
    // The layer follows the view's time extent, so the view decides which features show.
    Console.WriteLine("The layer displays data within the view's time extent.");
}
```

## Service version

<!-- key: dymaptic.GeoBlazor.Components.Layers.AnnotationFeatureLayer#property:Version#1 hash: 050f6aea4ada09b3 -->

```csharp
var layer = new FeatureLayer("https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0");

await layer.Load();

// ArcGIS reads layer.version; GeoBlazor reads a server-backed property through an awaited getter.
double? version = await layer.GetVersion();
Console.WriteLine($"Service version: {version}");
```
