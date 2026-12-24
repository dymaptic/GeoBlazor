## Parquet layer from files

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#class:ParquetLayer#1 hash: a52c072cc3344d04 -->

```razor
<MapView Longitude="-96.5" Latitude="38" Zoom="4">
    <Map>
        @* ArcGIS passes data: new ParquetFilesData({ urls }); GeoBlazor nests the data as a child. *@
        <ParquetLayer>
            <ParquetFilesData Urls="@_urls" />
        </ParquetLayer>
    </Map>
</MapView>

@code {
    private readonly string[] _urls = ["url-to-parquet-file1.parquet", "url-to-parquet-file2.parquet"];
}
```

## Parquet files as the data source

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:Data#1 hash: 4a2bf294aa4ee4bc -->

```csharp
// One or more Parquet files make up the layer's data source.
var data = new ParquetFilesData(urls:
[
    "https://example.com/path/to/parquetfile1.parquet",
    "https://example.com/path/to/parquetfile2.parquet"
]);

var layer = new ParquetLayer(data: data);
```

## Parquet data from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:Data#2 hash: 58d2565848b0ec8e -->

```razor
@* ArcGIS: new ParquetPortalItemData({ portalItem: { id } }); GeoBlazor nests both as children. *@
<ParquetLayer>
    <ParquetPortalItemData>
        <PortalItem PortalItemId="6ab6f959c1684eb5a54db91644a89747" />
    </ParquetPortalItemData>
</ParquetLayer>
```

## Parquet layer URLs

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:Urls#1 hash: c3ac7823ecab5fd1 -->

```csharp
// ArcGIS also accepts a urls shorthand on the layer. GeoBlazor passes the files as ParquetFilesData.
var data = new ParquetFilesData(urls:
[
    "https://example.com/path/to/parquetfile1.parquet",
    "https://example.com/path/to/parquetfile2.parquet"
]);

var layer = new ParquetLayer(data: data);
```

## WKB geometry encoding

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:GeometryEncoding#1 hash: 5b9d71a8ea338d8c -->

```razor
@* ArcGIS: geometryEncoding: new ParquetGeometryEncodingWkb({ field }). GeoBlazor nests the encoding. *@
<ParquetLayer GeometryType="ParquetGeometryType.Polygon">
    <ParquetFilesData Urls="@_urls" />
    <GeometryEncodingWkb Field="polyGeometry" />
    <SpatialReference Wkid="4326" />
</ParquetLayer>

@code {
    private readonly string[] _urls = ["https://example.com/path/to/parquetfile.parquet"];
}
```

## Definition expression at construction

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:DefinitionExpression#1 hash: 2073882ef7653ac8 -->

```razor
@* Shows only the water wells whose Status is 'Constructed'. *@
<ParquetLayer DefinitionExpression="Status = 'Constructed'">
    <ParquetFilesData Urls="@_urls" />
</ParquetLayer>

@code {
    private readonly string[] _urls =
        ["https://jsapi.maps.arcgis.com/sharing/rest/content/items/6ab6f959c1684eb5a54db91644a89747/data"];
}
```

## Definition expression after load

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:DefinitionExpression#2 hash: 56474730eceda8a2 -->

```csharp
// ArcGIS assigns layer.definitionExpression; GeoBlazor's after-render setter is SetDefinitionExpression.
await layer.SetDefinitionExpression("Status = 'Constructed'");
```

## Out fields: every field

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:OutFields#1 hash: 22bfbd2a0b75707f -->

```razor
@* "*" asks the layer for every field in the Parquet files. *@
<ParquetLayer OutFields="@_allFields">
    <ParquetFilesData Urls="@_urls" />
</ParquetLayer>

@code {
    private readonly string[] _allFields = ["*"];
    private readonly string[] _urls = ["https://example.com/path/to/parquetfile.parquet"];
}
```

## Out fields: a named subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:OutFields#2 hash: d56d89ee9654ff53 -->

```razor
@* The listed fields are added to ParquetLayerView.availableFields, along with the render and label fields. *@
<ParquetLayer OutFields="@_fields">
    <ParquetFilesData Urls="@_urls" />
</ParquetLayer>

@code {
    private readonly string[] _fields = ["NAME", "POP_2010", "FIPS", "AREA"];
    private readonly string[] _urls = ["https://example.com/path/to/parquetfile.parquet"];
}
```

## Labels

<!-- key: dymaptic.GeoBlazor.Components.Layers.ParquetLayer#property:LabelingInfo#1 hash: f86c3e2d0083c076 -->

```razor
<ParquetLayer LabelsVisible="true">
    <ParquetFilesData Urls="@_urls" />
    @* ArcGIS assigns labelingInfo = [labelClass]; GeoBlazor renders the LabelClass as a child. *@
    <LabelClass>
        <LabelExpressionInfo Expression="$feature.NAME" />
        <TextSymbol HaloSize="1" Color="@(new MapColor(0, 0, 0))">
            <MapFont Size="10" />
        </TextSymbol>
    </LabelClass>
</ParquetLayer>

@code {
    private readonly string[] _urls = ["https://example.com/path/to/parquetfile.parquet"];
}
```
