## Connect to a stream layer with custom parameters

<!-- key: dymaptic.GeoBlazor.Components.StreamConnection#class:StreamConnection#1 hash: 078333787820d31e -->

```csharp
// GeoBlazor: Get connection parameters and configure them before connecting.
ConnectionParameters? parameters = await layer.CreateConnectionParameters();

if (parameters is not null)
{
    parameters.SpatialReference = new SpatialReference(2154);
}

StreamConnection? connection = await layer.Connect(
    spatialReference: new SpatialReference(2154)
);

// GeoBlazor: OnDataReceivedFunction is called for each incoming feature.
if (connection is not null)
{
    var pointSymbol = new SimpleMarkerSymbol(color: new MapColor(255, 0, 0));
    var graphicsLayer = new GraphicsLayer();

    connection.OnDataReceivedFunction = async (feature) =>
    {
        // Create a graphic from the received feature and add to the graphics layer.
        var graphic = new Graphic(feature.Geometry, pointSymbol, feature.Attributes);
        await graphicsLayer.Add(graphic);
    };
}
```
