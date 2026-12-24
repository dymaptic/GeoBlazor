## Stream layer from a stream service

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#class:StreamLayer#1 hash: c964bdf866c6f924 -->

```csharp
// PurgeOptions is a record rather than a component, so the layer is built in code.
StreamLayer layer = new(url: "https://geoeventsample1.esri.com:6443/arcgis/rest/services/LABus/StreamServer",
    purgeOptions: new PurgeOptions(DisplayCount: 10_000),
    maxReconnectionAttempts: 100,
    maxReconnectionInterval: 10)
{
    Renderer = new SimpleRenderer
    {
        Symbol = new SimpleMarkerSymbol
        {
            Size = 10,
            Color = new MapColor(255, 0, 0, 0.4)
        }
    }
};

await map.Add(layer); // map is the enclosing Map component's instance.
```

## Client-side stream layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#class:StreamLayer#3 hash: 0c902ddb33c0cfa1 -->

```razor
@* A client-side stream layer sets fields, a track id field and a geometry type, and no url or webSocketUrl. *@
<StreamLayer ObjectIdField="OBJECTID"
             GeometryType="SimpleGeometryType.Point"
             UpdateInterval="100">
    <Field Name="OBJECTID" Alias="ObjectId" Type="FieldType.Oid" />
    <Field Name="TRACKID" Alias="TrackId" Type="FieldType.Long" />
    <Field Name="STATUS" Alias="STATUS" Type="FieldType.String" />
    <TimeInfo TrackIdField="TRACKID" />
    <PopupTemplate Title="{status}" Content="{TRACKID}, {this}" />
    <SimpleRenderer>
        <SimpleMarkerSymbol Size="10" Color="@(new MapColor(255, 0, 0, 0.4))" />
    </SimpleRenderer>
</StreamLayer>
```

## Stream layer over a web socket

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#class:StreamLayer#2 hash: f62f67c4cabf7433 -->

```razor
<StreamLayer WebSocketUrl="ws://localhost:8000"
             GeometryType="SimpleGeometryType.Point"
             MaxReconnectionAttempts="100"
             MaxReconnectionInterval="10">
    <Field Name="OBJECTID" Alias="ObjectId" Type="FieldType.Oid" />
    <Field Name="TRACKID" Alias="TrackId" Type="FieldType.Long" />
    <TimeInfo TrackIdField="TRACKID" />
    <PopupTemplate Content="OBJECTID={OBJECTID}, TRACKID={TRACKID}" />
    <SimpleRenderer>
        <SimpleMarkerSymbol Size="10" Color="@(new MapColor(255, 0, 0, 0.4))" />
    </SimpleRenderer>
</StreamLayer>
```

## Send features on a timer

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#class:StreamLayer#4 hash: c7c56bd406feac31 -->

```csharp
// ArcGIS drives this with setInterval; a Blazor app runs the same loop with Task.Delay.
double lastX = -122.4;
double lastY = 37.8;

while (!cancellationToken.IsCancellationRequested)
{
    lastY += 500;

    // One message per tick carries every feature whose position changed.
    await layer.SendMessageToClient(new FeatureMessage(
    [
        new PortalFeature(attributes: new Dictionary<string, string>
        {
            ["TRACKID"] = "1",
            ["OBJECTID"] = "735",
            ["STATUS"] = "red"
        }, geometry: $"{{\"x\":{lastX},\"y\":{lastY}}}")
    ]));

    await Task.Delay(100, cancellationToken);
}
```

## Stream service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#property:Url#1 hash: a19ac3f3b98c493e -->

```razor
<MapView Longitude="-122.33" Latitude="47.6" Zoom="12">
    <Map>
        <StreamLayer Url="https://geoeventsample3.esri.com:6443/arcgis/rest/services/SeattleBus/StreamServer" />
    </Map>
</MapView>
```

## Purge options

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#property:PurgeOptions#1 hash: 51b04154ef04bab8 -->

```csharp
// Keep the last 5 known locations per flight, and at most 100,000 locations overall.
var layer = new StreamLayer(url: "https://geoeventsample1.esri.com:6443/arcgis/rest/services/LABus/StreamServer",
    purgeOptions: new PurgeOptions(DisplayCount: 100_000, MaxObservations: 5));
```

## Definition expression at construction

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#property:DefinitionExpression#1 hash: d1335c98c07f8d36 -->

```csharp
// Shows only the features whose region is 'central', and keeps the latest 10 per track id.
var layer = new StreamLayer(url: "https://geoeventsample1.esri.com:6443/arcgis/rest/services/LABus/StreamServer",
    definitionExpression: "region = 'central'",
    purgeOptions: new PurgeOptions(DisplayCount: 10_000, MaxObservations: 10));
```

## Definition expression after load

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#property:DefinitionExpression#2 hash: 31c36b9cbf2c2df7 -->

```csharp
// ArcGIS assigns layer.definitionExpression; GeoBlazor's after-render setter is SetDefinitionExpression.
// Buses going the other way drop out of the layer.
await layer.SetDefinitionExpression("route_id = '70'");
```

## Geometry definition

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#property:GeometryDefinition#1 hash: 10973fca84c78fbd -->

```csharp
// Only the features that intersect this expanded extent are drawn.
Extent viewExtent = (await view.GetExtent())!;
Extent? expanded = await viewExtent.Expand(0.9);

await layer.SetGeometryDefinition(expanded);
```

## Connection parameters

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#parameter:Connect.Parameters#1 hash: 06a6538ad6bc2f8e -->

```csharp
// ArcGIS reads layer.createConnectionParameters() and opens the socket itself.
// GeoBlazor splits the same values into the arguments of Connect.
ConnectionParameters parameters = (await layer.CreateConnectionParameters())!;

StreamConnection? connection = await layer.Connect(
    spatialReference: parameters.SpatialReference,
    geometryDefinition: parameters.GeometryDefinition,
    definitionExpression: parameters.DefinitionExpression,
    maxReconnectionAttempts: parameters.MaxReconnectionAttempts,
    maxReconnectionInterval: parameters.MaxReconnectionInterval,
    customParameters: parameters.CustomParameters);
```

## Filter message sent to the socket

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#parameter:SendMessageToSocket.Message#1 hash: 08a229fb0f3c10ea -->

```csharp
// The layer sends this itself when geometryDefinition or definitionExpression change.
async Task SendFilterAsync(StreamLayer layer, Extent viewExtent)
{
    Extent? expanded = await viewExtent.Expand(0.8);

    await layer.SendMessageToSocket(new
    {
        filter = new
        {
            @where = "Status = 'green'",
            geometry = JsonSerializer.Serialize(expanded),
            outFields = new[] { "*" }
        }
    });
}
```

## Add a feature to a client-side layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#parameter:SendMessageToClient.Message#1 hash: 32dca99d7ed228fb -->

```csharp
// ArcGIS: layer.sendMessageToClient({ type: "features", features }). GeoBlazor types the message.
// GeoBlazor's PortalFeature carries attributes as strings, so the numbers are written as strings.
await layer.SendMessageToClient(new FeatureMessage(
[
    new PortalFeature(attributes: new Dictionary<string, string>
    {
        ["trackId"] = "1",
        ["OBJECTID"] = "735",
        ["status"] = "red"
    }, geometry: "{\"x\":-122.4194,\"y\":37.7749}")
]));
```

## Delete features by track id

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#parameter:SendMessageToClient.Message#2 hash: 7c7b135a84015155 -->

```csharp
// Track ids come from the feature attributes, here collected from a layer view query.
long[] trackIds = features
    .Select(feature => Convert.ToInt64(feature.Attributes["TRACKID"]))
    .ToArray();

await layer.SendMessageToClient(new DeleteMessage { TrackIds = trackIds });
```

## Delete or clear visible features

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#parameter:SendMessageToClient.Message#3 hash: 2227f88eb384b261 -->

```csharp
// ArcGIS: layer.sendMessageToClient({ type: "delete", objectIds }), after layerView.queryObjectIds(…).
await layer.SendMessageToClient(new DeleteMessage { ObjectIds = objectIds });

// ArcGIS: layer.sendMessageToClient({ type: "clear" }) drops everything the layer holds.
await layer.SendMessageToClient(new ClearMessage());
```

## 3D labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.StreamLayer#property:LabelingInfo#1 hash: 7a2ff928a93acb50 -->

```razor
<StreamLayer Url="https://geoeventsample3.esri.com:6443/arcgis/rest/services/SeattleBus/StreamServer"
             LabelsVisible="true">
    @* A stream layer in a scene needs a LabelSymbol3D with a TextSymbol3DLayer, not a 2D text symbol. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <LabelSymbol3D>
            <TextSymbol3DLayer Size="12">
                <Symbol3DMaterial Color="@(new MapColor(49, 163, 84))" />
            </TextSymbol3DLayer>
        </LabelSymbol3D>
    </LabelClass>
</StreamLayer>
```
