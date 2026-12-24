namespace dymaptic.GeoBlazor.Serialization;

internal class LayerViewConverter : JsonConverter<LayerView>
{
    public override LayerView? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var newOptions = new JsonSerializerOptions(options)
        {
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
        };
        Utf8JsonReader cloneReader = reader;

        if (JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, newOptions) is not
            IDictionary<string, object?> values)
        {
            return null;
        }

        if (!values.TryGetValue("type", out object? typeValue) || typeValue?.ToString() is not { } typeName)
        {
            return null;
        }

        Type? targetType = ResolveTargetType(typeName);

        // An abstract target cannot be materialized. System.Text.Json routes such a type back through its own
        // MultiTypeConverter, which finds no concrete subclass, consumes the payload, and returns null, so
        // `LayerView` arrived null for every type on CustomGenerationRules.TypesThatShouldBeAbstract - imagery,
        // imagery-tile, scene, viewshed and the rest - and a consumer casting it to the declared type threw a
        // NullReferenceException (ProExtensionTests.TestCanGetSourceScaleFromImageryTileLayerView). The concrete
        // mirror below carries the same members the base class does, so the payload is never lost.
        if (targetType is not null && !targetType.IsAbstract)
        {
            return (LayerView?)JsonSerializer.Deserialize(ref cloneReader, targetType, newOptions);
        }

        return CreateUnclassified(values, typeName);
    }

    private static Type? ResolveTargetType(string typeName) => typeName switch
    {
        "feature" => typeof(FeatureLayerView),
        "csv" => typeof(CSVLayerView),
        "geojson" => typeof(GeoJSONLayerView),
        "geo-rss" => typeof(GeoRSSLayerView),
        "graphics" => typeof(GraphicsLayerView),
        "imagery" => typeof(ImageryLayerView),
        "imagery-tile" => typeof(ImageryTileLayerView),
        "kml" => typeof(KMLLayerView),
        "vector-tile" => typeof(VectorTileLayerView),
        "wfs" => typeof(WFSLayerView),
        "annotation-feature" => typeof(AnnotationFeatureLayerView),
        "building-scene" => typeof(BuildingSceneLayerView),
        "catalog" => typeof(CatalogLayerView),
        "catalog-dynamic-group" => typeof(CatalogDynamicGroupLayerView),
        "catalog-footprint" => typeof(CatalogFootprintLayerView),
        "dimension" => typeof(DimensionLayerView),
        "dimension-feature" => typeof(DimensionFeatureLayerView),
        "group" => typeof(GroupLayerView),
        "line-of-sight" => typeof(LineOfSightLayerView),
        "media" => typeof(MediaLayerView),
        "ogc-feature" => typeof(OGCFeatureLayerView),
        "oriented-imagery" => typeof(OrientedImageryLayerView),
        "parquet" => typeof(ParquetLayerView),
        "point-cloud" => typeof(PointCloudLayerView),
        "scene" => typeof(SceneLayerView),
        "stream" => typeof(StreamLayerView),
        "subtype-group" => typeof(SubtypeGroupLayerView),
        "viewshed" => typeof(ViewshedLayerView),
        _ => null
    };

    /// <summary>
    ///     Builds the concrete stand-in for a payload whose layer type has no dedicated, instantiable C#
    ///     class: an unrecognized type string, or a recognized one whose C# class is abstract.
    /// </summary>
    private static LayerView CreateUnclassified(IDictionary<string, object?> values, string typeName)
    {
        values.TryGetValue("spatialReferenceSupported", out object? spatialReferenceSupportedValue);
        bool.TryParse(spatialReferenceSupportedValue?.ToString(), out bool spatialReferenceSupported);
        values.TryGetValue("suspended", out object? suspendedValue);
        bool.TryParse(suspendedValue?.ToString(), out bool suspended);
        values.TryGetValue("updating", out object? updatingValue);
        bool.TryParse(updatingValue?.ToString(), out bool updating);
        values.TryGetValue("visibleAtCurrentScale", out object? visibleAtCurrentScaleValue);
        bool.TryParse(visibleAtCurrentScaleValue?.ToString(), out bool visibleAtCurrentScale);
        values.TryGetValue("visibleAtCurrentTimeExtent", out object? visibleAtCurrentTimeExtentValue);
        bool.TryParse(visibleAtCurrentTimeExtentValue?.ToString(), out bool visibleAtCurrentTimeExtent);
        if (!typeName.TryFromWireValue<LayerType>(out LayerType layerType))
        {
            layerType = LayerType.Unknown;
        }

        return new UnclassifiedLayerView(layerType,
            spatialReferenceSupported,
            suspended,
            updating,
            visibleAtCurrentScale,
            visibleAtCurrentTimeExtent);
    }

    /// <summary>
    ///     The concrete type this converter hands back when the wire payload names no dedicated subclass.
    ///     <see cref="LayerView" /> follows ArcGIS in being abstract, because ArcGIS never instantiates it, so a
    ///     converter that has to return something cannot return the base class itself.
    /// </summary>
    private sealed class UnclassifiedLayerView : LayerView
    {
        [ActivatorUtilitiesConstructor]
        public UnclassifiedLayerView()
        {
        }

        public UnclassifiedLayerView(LayerType type, bool? spatialReferenceSupported, bool? suspended,
            bool? updating, bool? visibleAtCurrentScale, bool? visibleAtCurrentTimeExtent)
            : base(type, spatialReferenceSupported, suspended, updating, visibleAtCurrentScale,
                visibleAtCurrentTimeExtent)
        {
        }
    }

    public override void Write(Utf8JsonWriter writer, LayerView value, JsonSerializerOptions options)
    {
        switch (value)
        {
            case FeatureLayerView flv:
                JsonSerializer.Serialize(writer, flv, options);

                break;
            case CSVLayerView csvlv:
                JsonSerializer.Serialize(writer, csvlv, options);

                break;
            case GeoJSONLayerView geojsonlv:
                JsonSerializer.Serialize(writer, geojsonlv, options);

                break;
            case GeoRSSLayerView georsslv:
                JsonSerializer.Serialize(writer, georsslv, options);

                break;
            case GraphicsLayerView glv:
                JsonSerializer.Serialize(writer, glv, options);

                break;
            case ImageryLayerView ilv:
                JsonSerializer.Serialize(writer, ilv, options);

                break;
            case KMLLayerView klv:
                JsonSerializer.Serialize(writer, klv, options);

                break;
            case WFSLayerView wfs:
                JsonSerializer.Serialize(writer, wfs, options);

                break;
            default:
                writer.WriteStartObject();
                writer.WriteString(nameof(LayerView.Type), value.Type?.ToString());

                if (value.SpatialReferenceSupported is not null)
                {
                    writer.WriteBoolean(nameof(LayerView.SpatialReferenceSupported), value.SpatialReferenceSupported.Value);
                }

                if (value.Suspended is not null)
                {
                    writer.WriteBoolean(nameof(LayerView.Suspended), value.Suspended.Value);
                }

                if (value.Updating is not null)
                {
                    writer.WriteBoolean(nameof(LayerView.Updating), value.Updating.Value);
                }

                if (value.VisibleAtCurrentScale is not null)
                {
                    writer.WriteBoolean(nameof(LayerView.VisibleAtCurrentScale), value.VisibleAtCurrentScale.Value);
                }

                if (value.VisibleAtCurrentTimeExtent is not null)
                {
                    writer.WriteBoolean(nameof(LayerView.VisibleAtCurrentTimeExtent), value.VisibleAtCurrentTimeExtent.Value);
                }

                writer.WriteEndObject();

                break;
        }
    }
}
