## Graphics layer with a graphic

<!-- key: dymaptic.GeoBlazor.Components.Layers.GraphicsLayer#class:GraphicsLayer#1 hash: 5122e6e6547b39aa -->

```razor
<MapView Longitude="-118.805" Latitude="34.027" Zoom="13">
    <Map>
        @* A client-side layer holds graphics that exist only in the browser. *@
        <GraphicsLayer>
            <Graphic>
                <Point Longitude="-118.805" Latitude="34.027" />
                <SimpleMarkerSymbol Color="@(new MapColor(0, 122, 194))" />
            </Graphic>
        </GraphicsLayer>
    </Map>
</MapView>
```

## Add graphics

<!-- key: dymaptic.GeoBlazor.Components.Layers.GraphicsLayer#property:Graphics#1 hash: 0a83370b9c7e78bc -->

```csharp
var layer = new GraphicsLayer();
var point = new Point(-118.805, 34.027);

// ArcGIS pushes into layer.graphics; GeoBlazor awaits Add for one graphic and AddMany for a collection.
await layer.Add(new Graphic(point, new SimpleMarkerSymbol(color: new MapColor(0, 122, 194))));

List<Graphic> moreGraphics = [new Graphic(point), new Graphic(point)];
await layer.AddMany(moreGraphics);
```
