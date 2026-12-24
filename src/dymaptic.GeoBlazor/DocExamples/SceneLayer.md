## Scene layer from a scene service

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#class:SceneLayer#1 hash: 13383a443b1ed193 -->

```razor
@* A scene layer draws only in a 3D scene, not in a MapView. *@
<SceneView CameraHeading="0" CameraTilt="45">
    <Map>
        <SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0" />
    </Map>
</SceneView>
```

## Scene layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#class:SceneLayer#2 hash: b22218f3eec1781c -->

```razor
<SceneView CameraHeading="0" CameraTilt="45">
    <Map>
        <SceneLayer>
            <PortalItem PortalItemId="b8138adb2ba7479cadba52d382b34c3b" />
        </SceneLayer>
    </Map>
</SceneView>
```

## Definition expression

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#class:SceneLayer#4 hash: 6cd827f12617be48 -->

```razor
@* Shows only the flat roofs that are 20 meters or lower. *@
<SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0"
            DefinitionExpression="Type_Toit = 'plat' AND H_MAX &lt;= 20" />
```

## Definition expression on an existing layer

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:DefinitionExpression#1 hash: c414459f22cc901c -->

```razor
@* The same restriction, set as a property rather than passed at construction. *@
<SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0"
            DefinitionExpression="Type_Toit = 'plat' AND H_MAX &lt;= 20" />
```

## Mask the layer to a polygon

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:Filter#1 hash: 17658bfedcf8b666 -->

```csharp
// ArcGIS: layer.filter = new SceneFilter({ geometries: [polygon], spatialRelationship: "contains" }).
// GeoBlazor: the hand-written SceneFilter record takes the same two values.
void MaskToPolygon(SceneLayer layer, Polygon polygon)
{
    layer.Filter = new SceneFilter(Geometries: [polygon],
        SpatialRelationship: SceneFilterSpatialRelationship.Contains);
}
```

## 3D labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:LabelingInfo#1 hash: 2eb55920a29a7543 -->

```razor
<SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0">
    @* A scene layer needs a LabelSymbol3D with a TextSymbol3DLayer, not a 2D text symbol. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <LabelSymbol3D>
            <TextSymbol3DLayer Size="12">
                <Symbol3DMaterial Color="@(new MapColor(49, 163, 84))" />
            </TextSymbol3DLayer>
        </LabelSymbol3D>
    </LabelClass>
</SceneLayer>
```

## Read the layer's time extent

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:TimeExtent#1 hash: abf32151fbb83786 -->

```csharp
// ArcGIS reads layer.useViewTime and layer.timeExtent directly; GeoBlazor awaits the getters.
if (await layer.GetUseViewTime() == false)
{
    TimeExtent? timeExtent = await layer.GetTimeExtent();

    if (timeExtent is not null)
    {
        Console.WriteLine($"Current timeExtent: {timeExtent.Start} - {timeExtent.End}");
    }
    else
    {
        Console.WriteLine("The layer will display data within the view's timeExtent.");
    }
}
```

## Layer time extent that ignores the view's

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:TimeExtent#2 hash: 6ddc2fc18e8a3559 -->

```razor
@* With UseViewTime false the layer honors its own time extent and ignores the view's. *@
<SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer"
            TimeExtent="@_timeExtent"
            UseViewTime="false" />

@code {
    private readonly TimeExtent _timeExtent = new(new DateTime(2014, 5, 18), new DateTime(2014, 5, 19));
}
```

## Layer and view time extents

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:TimeExtent#3 hash: 31e16af9f25e4db4 -->

```razor
<SceneView @ref="view" CameraHeading="0" CameraTilt="45">
    <Map>
        @* Features within the intersection of the view and layer extents are drawn, so 1976 to 1981. *@
        <SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer"
                    TimeExtent="@_layerTimeExtent" />
    </Map>
</SceneView>

@code {
    private SceneView? view;
    private readonly TimeExtent _layerTimeExtent = new(new DateTime(1974, 1, 1), new DateTime(1981, 1, 1));
    private readonly TimeExtent _viewTimeExtent = new(new DateTime(1976, 1, 1), new DateTime(2002, 1, 1));

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender || view is null)
        {
            return;
        }

        // ArcGIS sets view.timeExtent; GeoBlazor's views take no TimeExtent parameter, so it is a method.
        await view.SetTimeExtent(_viewTimeExtent);
    }
}
```

## Read whether the layer follows the view's time

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:UseViewTime#1 hash: 8d6876c497558aa6 -->

```csharp
// ArcGIS reads layer.useViewTime directly; GeoBlazor awaits GetUseViewTime().
if (await layer.GetUseViewTime() == true)
{
    TimeExtent? viewTimeExtent = await view.GetTimeExtent();
    Console.WriteLine($"Displaying data between {viewTimeExtent?.Start} and {viewTimeExtent?.End}");
}
```

## Out fields: every field

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:OutFields#1 hash: 6a0ea7536b700fef -->

```razor
@* "*" asks the layer for every field the service publishes. *@
<SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0"
            OutFields="@_allFields" />

@code {
    private readonly string[] _allFields = ["*"];
}
```

## Out fields: a named subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#property:OutFields#2 hash: 99f4aad146ff5d9a -->

```razor
@* These fields join the scene layer view's availableFields, and are what client-side queries use. *@
<SceneLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Paris_3D_Local_WSL2/SceneServer/layers/0"
            OutFields="@_fields" />

@code {
    private readonly string[] _fields = ["NAME", "POP_2010", "FIPS", "AREA"];
}
```

## Cached statistics for a field

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#parameter:QueryCachedStatistics.Options#1 hash: c9e302505c59115e -->

```csharp
// ArcGIS resolves queryCachedStatistics() with a statistics object; GeoBlazor returns it as JSON.
string? statistics = await layer.QueryCachedStatistics("FIELDNAME");

Console.WriteLine(statistics);
```

## Convert a model with a default origin

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#parameter:ConvertMesh.Options#1 hash: dc5afaea3ac2f18b -->

```csharp
// ArcGIS: layer.convertMesh([file], { defaultOrigin: view.center.clone() }).
// GeoBlazor takes the model files as streams and the options as a record.
async Task ConvertAsync(SceneLayer layer, Stream modelFile, Point viewCenter, GraphicsLayer graphicsLayer)
{
    ConvertMeshResult? result = await layer.ConvertMesh([modelFile],
        new ConvertMeshOptions { DefaultOrigin = viewCenter });

    if (result is null)
    {
        return;
    }

    // The converted mesh is a geometry, so it goes onto the map as a graphic.
    var graphic = new Graphic(result.Mesh);
    await graphicsLayer.Add(graphic);
}
```

## Update the sketch after converting a model

<!-- key: dymaptic.GeoBlazor.Components.Layers.SceneLayer#parameter:ConvertMesh.Options#2 hash: 72265bc04c15bbf2 -->

```csharp
async Task ConvertAsync(SceneLayer layer, Stream modelFile, GraphicsLayer graphicsLayer, MeshSymbol3D meshSymbol,
    SketchViewModel sketchViewModel)
{
    ConvertMeshResult? result = await layer.ConvertMesh([modelFile]);

    if (result?.GeoreferenceInfo is not null)
    {
        // The model carries its own georeferencing: place it and start a sketch update.
        var graphic = new Graphic(result.Mesh, meshSymbol);
        await graphicsLayer.Add(graphic);
        await sketchViewModel.Update(graphic);

        // The model's origin was reprojected if these spatial references differ, which costs accuracy.
    }
    else if (result is not null)
    {
        // No intrinsic georeferencing, so let the user place the mesh interactively.
        await sketchViewModel.Place(result.Mesh);
    }
}
```
