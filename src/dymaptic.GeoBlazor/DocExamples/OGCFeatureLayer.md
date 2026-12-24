## OGC feature layer from a collection

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#class:OGCFeatureLayer#1 hash: 1bb0bd35fecb26e3 -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        @* The layer joins the map by rendering as a child of Map; no map.add() call is needed. *@
        <OGCFeatureLayer Url="https://vtp2.geo-solutions.it/geoserver/ogc/features"
                         CollectionId="ne:countries50m" />
    </Map>
</MapView>
```

## Look up a field by name

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:FieldsIndex#1 hash: 2f09fec1195f4830 -->

```csharp
var layer = new OGCFeatureLayer(url: "https://vtp2.geo-solutions.it/geoserver/ogc/features",
    collectionId: "ne:countries50m");

FieldsIndex fieldsIndex = (await layer.GetFieldsIndex())!;

// The lookup ignores case. ArcGIS returns the Field itself; GeoBlazor types the result as object,
// so cast it before reading the field's members.
Field? field = await fieldsIndex.Get("SoMeFiEld") as Field;

if (field is not null)
{
    Console.WriteLine(field.Name); // SomeField
}
```

## Layer title

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:Title#1 hash: 344670748d4da790 -->

```csharp
var layer = new OGCFeatureLayer(url: "http://myserver/geoserver/ogc/features", collectionId: "topp:states");

// ArcGIS reads layer.title once the layer's when() promise resolves; GeoBlazor awaits GetTitle().
string? title = await layer.GetTitle();

Console.WriteLine(title ?? "No title available");
```

## Object id field

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:ObjectIdField#1 hash: 38047ceb160addfa -->

```razor
@* "WOE_ID" is the existing GeoJSON numeric field, used here as the object id. *@
<OGCFeatureLayer Url="https://vtp2.geo-solutions.it/geoserver/ogc/features"
                 CollectionId="ne:countries50m"
                 ObjectIdField="WOE_ID" />
```

## Service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:Url#1 hash: 3cfd0faa289c3f45 -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        @* The url of the OGC API Features server, with the collection named separately. *@
        <OGCFeatureLayer Url="http://myserver/geoserver/ogc/features"
                         CollectionId="topp:states" />
    </Map>
</MapView>
```

## Labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:LabelingInfo#1 hash: 541b33133ab27621 -->

```razor
<OGCFeatureLayer Url="http://myserver/geoserver/ogc/features"
                 CollectionId="topp:states"
                 LabelsVisible="true">
    @* ArcGIS assigns labelingInfo = [new LabelClass(…)]; GeoBlazor renders the LabelClass as a child. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
            <MapFont Size="10" />
        </TextSymbol>
    </LabelClass>
</OGCFeatureLayer>
```

## Geometry type

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:GeometryType#1 hash: 6b482382021c6817 -->

```razor
@* ArcGIS passes the string "polygon"; GeoBlazor uses the SimpleGeometryType enum. *@
<OGCFeatureLayer Url="http://myserver/geoserver/ogc/features"
                 CollectionId="topp:states"
                 GeometryType="SimpleGeometryType.Polygon" />
```

## Layer description

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:Description#1 hash: 6e4ea0a04888a774 -->

```csharp
var layer = new OGCFeatureLayer(url: "http://cloudsdi.geo-solutions.it/geoserver/wfs3",
    collectionId: "topp:states");

// ArcGIS reads layer.description once the layer's when() promise resolves; GeoBlazor awaits GetDescription().
string? description = await layer.GetDescription();

Console.WriteLine(description ?? "No description available");
```

## Collection id

<!-- key: dymaptic.GeoBlazor.Components.Layers.OGCFeatureLayer#property:CollectionId#1 hash: 87d00fd85f582917 -->

```razor
@* The collection id names the feature collection on the OGC API Features server. *@
<OGCFeatureLayer Url="http://myserver/geoserver/ogc/features"
                 CollectionId="topp:states" />
```
