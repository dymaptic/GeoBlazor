namespace dymaptic.GeoBlazor.Serialization;

internal class LayerConverter : JsonConverter<Layer>
{
    public override Layer? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var newOptions = new JsonSerializerOptions(options)
        {
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
        };
        Utf8JsonReader cloneReader = reader;

        if (JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, newOptions) is not
            IDictionary<string, object?> temp)
        {
            return new UnknownLayer();
        }

        if (temp.TryGetValue("type", out object? typeValue))
        {
            switch (typeValue?.ToString())
            {
                case "feature":
                    return JsonSerializer.Deserialize<FeatureLayer>(ref cloneReader, newOptions);
                case "graphics":
                    return JsonSerializer.Deserialize<GraphicsLayer>(ref cloneReader, newOptions);
                case "geo-json":
                case "geojson":
                    return JsonSerializer.Deserialize<GeoJSONLayer>(ref cloneReader, newOptions);
                case "geo-rss":
                case "georss":
                    return JsonSerializer.Deserialize<GeoRSSLayer>(ref cloneReader, newOptions);
                case "tile":
                    return JsonSerializer.Deserialize<TileLayer>(ref cloneReader, newOptions);
                case "vector-tile":
                    return JsonSerializer.Deserialize<VectorTileLayer>(ref cloneReader, newOptions);
                case "open-street-map":
                    return JsonSerializer.Deserialize<OpenStreetMapLayer>(ref cloneReader, newOptions);
                case "csv":
                    return JsonSerializer.Deserialize<CSVLayer>(ref cloneReader, newOptions);
                case "kml":
                    return JsonSerializer.Deserialize<KMLLayer>(ref cloneReader, newOptions);
                case "wcs":
                    return JsonSerializer.Deserialize<WCSLayer>(ref cloneReader, newOptions);
                case "imagery":
                    return JsonSerializer.Deserialize<ImageryLayer>(ref cloneReader, newOptions);
                case "map-image":
                    return JsonSerializer.Deserialize<MapImageLayer>(ref cloneReader, newOptions);
                case "imagery-tile":
                    return JsonSerializer.Deserialize<ImageryTileLayer>(ref cloneReader, newOptions);
                case "web-tile":
                    return JsonSerializer.Deserialize<WebTileLayer>(ref cloneReader, newOptions);
                case "wfs":
                    return JsonSerializer.Deserialize<WFSLayer>(ref cloneReader, newOptions);
                case "wms":
                    return JsonSerializer.Deserialize<WMSLayer>(ref cloneReader, newOptions);
                case "wmts":
                    return JsonSerializer.Deserialize<WMTSLayer>(ref cloneReader, newOptions);
                case "unsupported":
                    return JsonSerializer.Deserialize<UnsupportedLayer>(ref cloneReader, newOptions);
                case "unknown":
                    return JsonSerializer.Deserialize<UnknownLayer>(ref cloneReader, newOptions);
                case "gaussian-splat":
                    return JsonSerializer.Deserialize<GaussianSplatLayer>(ref cloneReader, newOptions);
                case "dimension-feature":
                    return JsonSerializer.Deserialize<DimensionFeatureLayer>(ref cloneReader, newOptions);
                case "annotation-feature":
                    return JsonSerializer.Deserialize<AnnotationFeatureLayer>(ref cloneReader, newOptions);
                // Every concrete layer class needs an arm here. Without one, a `Layer`-typed readback falls
                // through to UnknownLayer, and any consumer that then copies its properties onto the concrete
                // component throws (Object type ... does not match target type UnknownLayer).
                //
                // The arm's target has to be instantiable, because System.Text.Json routes an abstract type back
                // through its own MultiTypeConverter, which finds no concrete subclass, consumes the payload and
                // returns null - losing the whole layer rather than one member. `base-tile` therefore has no arm:
                // ArcGIS declares BaseTileLayer abstract and no shipped class in 5.1.17 extends it (TileLayer,
                // WebTileLayer and VectorTileLayer extend the mixin intersection instead), so GeoBlazor mirrors
                // it as an abstract class with no concrete subclass, and V5 documents that a C# consumer builds a
                // concrete subclass instead. A custom BaseTileLayer subclass in JavaScript still reports
                // `type: "base-tile"` - `buildDotNetLayer` in Scripts/layer.ts sends exactly that payload here -
                // so it lands on the unclassified fallback below, which keeps the Layer-level members.
                case "bing-maps":
                    return JsonSerializer.Deserialize<BingMapsLayer>(ref cloneReader, newOptions);
                case "building-scene":
                    return JsonSerializer.Deserialize<BuildingSceneLayer>(ref cloneReader, newOptions);
                case "catalog":
                    return JsonSerializer.Deserialize<CatalogLayer>(ref cloneReader, newOptions);
                case "dimension":
                    return JsonSerializer.Deserialize<DimensionLayer>(ref cloneReader, newOptions);
                case "knowledge-graph":
                    return JsonSerializer.Deserialize<KnowledgeGraphLayer>(ref cloneReader, newOptions);
                case "map-notes":
                    return JsonSerializer.Deserialize<MapNotesLayer>(ref cloneReader, newOptions);
                case "media":
                    return JsonSerializer.Deserialize<MediaLayer>(ref cloneReader, newOptions);
                case "ogc-feature":
                    return JsonSerializer.Deserialize<OGCFeatureLayer>(ref cloneReader, newOptions);
                case "oriented-imagery":
                    return JsonSerializer.Deserialize<OrientedImageryLayer>(ref cloneReader, newOptions);
                case "parquet":
                    return JsonSerializer.Deserialize<ParquetLayer>(ref cloneReader, newOptions);
                case "point-cloud":
                    return JsonSerializer.Deserialize<PointCloudLayer>(ref cloneReader, newOptions);
                case "route":
                    return JsonSerializer.Deserialize<RouteLayer>(ref cloneReader, newOptions);
                case "scene":
                    return JsonSerializer.Deserialize<SceneLayer>(ref cloneReader, newOptions);
                case "stream":
                    return JsonSerializer.Deserialize<StreamLayer>(ref cloneReader, newOptions);
                case "subtype-group":
                    return JsonSerializer.Deserialize<SubtypeGroupLayer>(ref cloneReader, newOptions);
                case "video":
                    return JsonSerializer.Deserialize<VideoLayer>(ref cloneReader, newOptions);
                case "viewshed":
                    return JsonSerializer.Deserialize<ViewshedLayer>(ref cloneReader, newOptions);
                case "voxel":
                    return JsonSerializer.Deserialize<VoxelLayer>(ref cloneReader, newOptions);
                case "catalog-dynamic-group":
                    return JsonSerializer.Deserialize<CatalogDynamicGroupLayer>(ref cloneReader, newOptions);
                case "catalog-footprint":
                    return JsonSerializer.Deserialize<CatalogFootprintLayer>(ref cloneReader, newOptions);
                case "elevation":
                    return JsonSerializer.Deserialize<ElevationLayer>(ref cloneReader, newOptions);
                case "group":
                    return JsonSerializer.Deserialize<GroupLayer>(ref cloneReader, newOptions);
                case "integrated-mesh":
                    return JsonSerializer.Deserialize<IntegratedMeshLayer>(ref cloneReader, newOptions);
                case "integrated-mesh-3dtiles":
                    return JsonSerializer.Deserialize<IntegratedMesh3DTilesLayer>(ref cloneReader, newOptions);
                case "knowledge-graph-sublayer":
                    return JsonSerializer.Deserialize<KnowledgeGraphSublayer>(ref cloneReader, newOptions);
                case "line-of-sight":
                    return JsonSerializer.Deserialize<LineOfSightLayer>(ref cloneReader, newOptions);
                case "link-chart":
                    return JsonSerializer.Deserialize<LinkChartLayer>(ref cloneReader, newOptions);
                case "multiple-parameter-value-feature-record-set":
                    return JsonSerializer.Deserialize<MultipleParameterValueFeatureRecordSetLayer>(ref cloneReader,
                        newOptions);
                case "multiple-parameter-value-raster-data":
                    return JsonSerializer.Deserialize<MultipleParameterValueRasterDataLayer>(ref cloneReader,
                        newOptions);
                case "single-parameter-value-feature-record-set":
                    return JsonSerializer.Deserialize<SingleParameterValueFeatureRecordSetLayer>(ref cloneReader,
                        newOptions);
                case "single-parameter-value-raster-data":
                    return JsonSerializer.Deserialize<SingleParameterValueRasterDataLayer>(ref cloneReader,
                        newOptions);
                case null:
                    return null;
            }

            Debug.WriteLine("Unknown layer type encountered: " + typeValue);
        }

        temp.TryGetValue("arcGisLayerId", out object? arcGisLayerIdValue);
        string? arcGisLayerId = arcGisLayerIdValue?.ToString();
        temp.TryGetValue("fullExtent", out object? fullExtentValue);

        Extent? fullExtent = fullExtentValue is not null
            ? JsonSerializer.Deserialize<Extent>(fullExtentValue.ToString()!, newOptions)
            : null;
        temp.TryGetValue("listMode", out object? listModeValue);
        string? listMode = listModeValue?.ToString();
        listMode.TryFromWireValue<ListMode>(out ListMode listModeEnum);
        temp.TryGetValue("opacity", out object? opacityValue);
        double.TryParse(opacityValue?.ToString(), out double opacity);
        temp.TryGetValue("title", out object? titleValue);
        string? title = titleValue?.ToString();
        temp.TryGetValue("visibilityTimeExtent", out object? visibilityTimeExtentValue);

        TimeExtent? visibilityTimeExtent = visibilityTimeExtentValue is not null
            ? JsonSerializer.Deserialize<TimeExtent>(visibilityTimeExtentValue.ToString()!, newOptions)
            : null;
        temp.TryGetValue("visible", out object? visibleValue);
        bool.TryParse(visibleValue?.ToString(), out bool visible);

        return new UnknownLayer(arcGISLayerId: arcGisLayerId, fullExtent: fullExtent, listMode: listModeEnum,
            opacity: opacity, title: title, visibilityTimeExtent: visibilityTimeExtent, visible: visible);
    }

    public override void Write(Utf8JsonWriter writer, Layer value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}

internal class FullExtentConverter : JsonConverter<Extent>
{
    public override Extent? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var newOptions = new JsonSerializerOptions(options)
        {
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
        };

        Utf8JsonReader cloneReader = reader;

        if (JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, newOptions) is not
            IDictionary<string, object?> temp)
        {
            return null;
        }

        foreach (string propertyName in requiredProperties)
        {
            if (!temp.ContainsKey(propertyName)
                || temp[propertyName] is null or JsonElement { ValueKind: JsonValueKind.Null })
            {
                return null;
            }
        }

        return JsonSerializer.Deserialize<Extent>(ref cloneReader, newOptions);
    }

    public override void Write(Utf8JsonWriter writer, Extent value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }

    private static readonly string[] requiredProperties =
    [
        nameof(Extent.Xmax).ToLowerInvariant(),
        nameof(Extent.Xmin).ToLowerInvariant(),
        nameof(Extent.Ymax).ToLowerInvariant(),
        nameof(Extent.Ymin).ToLowerInvariant()
    ];
}