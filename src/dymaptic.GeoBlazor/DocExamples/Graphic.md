## Polyline graphic with attributes

<!-- key: dymaptic.GeoBlazor.Components.Graphic#class:Graphic#1 hash: 00625ee77596b2e5 -->

```razor
@* ArcGIS adds the graphic to view.graphics; GeoBlazor puts it on a GraphicsLayer. *@
<MapView Longitude="-102.5" Latitude="41" Zoom="4">
    <Map>
        <GraphicsLayer>
            <Graphic Attributes="@_attributes">
                <Polyline Paths="@_paths" />
                <SimpleLineSymbol Color="@(new MapColor(226, 119, 40))" Width="@(new Dimension(4))" />
            </Graphic>
        </GraphicsLayer>
    </Map>
</MapView>

@code {
    private readonly MapPath[] _paths =
    [
        new MapPath(new MapPoint(-111.30, 52.68), new MapPoint(-98, 49.5), new MapPoint(-93.94, 29.89))
    ];

    private readonly AttributesDictionary _attributes = new(new Dictionary<string, object?>
    {
        ["Name"] = "Keystone Pipeline",
        ["Owner"] = "TransCanada"
    });
}
```

## Read the aggregate geometries of a feature

<!-- key: dymaptic.GeoBlazor.Components.Graphic#property:AggregateGeometries#1 hash: 5e68f4fa5bad9c7e -->

```csharp
// ArcGIS: feature.aggregateGeometries.aggregateExtent, produced by an "envelope-aggregate"
// statistic. GeoBlazor keeps the aggregate geometries as JSON on Graphic.AggregateGeometries.
var extentStatistic = new StatisticDefinition(
    OutStatisticFieldName: "aggregateExtent",
    StatisticType: StatisticDefinitionStatisticType.EnvelopeAggregate);

Query query = await layer.CreateQuery();
query.GroupByFieldsForStatistics = ["Region"];
query.OutStatistics = [extentStatistic];

FeatureSet? results = await layer.QueryFeatures(query);
foreach (Graphic feature in results?.Features ?? [])
{
    if (feature.Attributes["Region"] as string != "Midwest")
    {
        continue;
    }

    object? aggregates = await feature.GetAggregateGeometries();
    // …or the serialized form the graphic carries.
    string? aggregateJson = feature.AggregateGeometries;
}
```

## Graphic attributes

<!-- key: dymaptic.GeoBlazor.Components.Graphic#property:Attributes#1 hash: 6e7b146fe428ab38 -->

```csharp
// ArcGIS: graphic.attributes = { name: "Spruce", … }. GeoBlazor uses the AttributesDictionary
// on the same property.
var graphic = new Graphic();
graphic.Attributes = new AttributesDictionary(new Dictionary<string, object?>
{
    ["name"] = "Spruce",
    ["family"] = "Pinaceae",
    ["count"] = 126
});

// One value at a time, pushed to the JavaScript graphic.
await graphic.SetAttribute("name", "Spruce");
object? family = await graphic.GetAttribute("family");
```

## Graphic geometry

<!-- key: dymaptic.GeoBlazor.Components.Graphic#property:Geometry#1 hash: 203019dba0530927 -->

```csharp
// ArcGIS: new Graphic({ geometry: { type: "point", … }, symbol: { type: "simple-marker", … } }).
// GeoBlazor takes the same two objects in the constructor.
var point = new Point(-71.2643, 42.0909);
var markerSymbol = new SimpleMarkerSymbol(color: new MapColor(226, 119, 40));

var pointGraphic = new Graphic(geometry: point, symbol: markerSymbol);

// The geometry has an awaited setter too.
await pointGraphic.SetGeometry(new Point(-71.06, 42.36));
```

## Graphic origin

<!-- key: dymaptic.GeoBlazor.Components.Graphic#property:Origin#1 hash: c28925af60e8822a -->

```csharp
// ArcGIS: result.graphic?.origin?.layerId. GeoBlazor returns the same origin object, with the
// GeoBlazor layer id beside the ArcGIS one.
GraphicOrigin? origin = await graphic.GetOrigin();
Guid? layerId = origin?.LayerId;
string? arcgisLayerId = origin?.ArcGISLayerId;
```

## Graphic popup template

<!-- key: dymaptic.GeoBlazor.Components.Graphic#property:PopupTemplate#1 hash: 29942d7cbf5de942 -->

```csharp
// ArcGIS: feature.popupTemplate = { title: "{NAME}", content: [{ type: "fields", fieldInfos: […] }] }.
// GeoBlazor builds the same template from typed parts.
var fieldInfos = new FieldInfo[]
{
    new(FieldName: "NAME", Label: "Name"),
    new(FieldName: "REGION", Label: "Region")
};

var popupTemplate = new PopupTemplate(
    title: new PopupTemplateTitle(),
    content: new PopupTemplateContent(
        popupTemplateContentContentCollection: [new FieldsContent(fieldInfos: fieldInfos)]));

// The template on a query result's features takes the same shape.
await graphic.SetPopupTemplate(popupTemplate);
```

## Graphic symbol

<!-- key: dymaptic.GeoBlazor.Components.Graphic#property:Symbol#1 hash: b95bc245fe082b03 -->

```csharp
// ArcGIS: a click handler that adds a simple-marker graphic at event.mapPoint.
// GeoBlazor hands the same point to the handler as ClickEvent.MapPoint.
async Task OnViewClick(ClickEvent clickEvent)
{
    var graphic = new Graphic(
        geometry: clickEvent.MapPoint,
        symbol: new SimpleMarkerSymbol(
            color: new MapColor("blue"),
            size: new Dimension(8),
            outline: new Outline(color: new MapColor("darkblue"), width: new Dimension(0.5))));

    await _graphicsLayer.Add(graphic);
}
```
