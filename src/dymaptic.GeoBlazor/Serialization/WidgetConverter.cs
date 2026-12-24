namespace dymaptic.GeoBlazor.Serialization;

internal class WidgetConverter : JsonConverter<Widget>
{
    public override Widget? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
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

        if (temp.TryGetValue("type", out object? typeValue))
        {
            switch (typeValue?.ToString())
            {
                case "area-measurement-2d":
                    return JsonSerializer.Deserialize<AreaMeasurement2DWidget>(ref cloneReader, newOptions);
                case "basemap-gallery":
                    return JsonSerializer.Deserialize<BasemapGalleryWidget>(ref cloneReader, newOptions);
                case "basemap-layer-list":
                    return JsonSerializer.Deserialize<BasemapLayerListWidget>(ref cloneReader, newOptions);
                case "basemap-toggle":
                    return JsonSerializer.Deserialize<BasemapToggleWidget>(ref cloneReader, newOptions);
                case "bookmarks":
                    return JsonSerializer.Deserialize<BookmarksWidget>(ref cloneReader, newOptions);
                case "compass":
                    return JsonSerializer.Deserialize<CompassWidget>(ref cloneReader, newOptions);
                case "expand":
                    return JsonSerializer.Deserialize<ExpandWidget>(ref cloneReader, newOptions);
                case "home":
                    return JsonSerializer.Deserialize<HomeWidget>(ref cloneReader, newOptions);
                case "layer-list":
                    return JsonSerializer.Deserialize<LayerListWidget>(ref cloneReader, newOptions);
                case "legend":
                    return JsonSerializer.Deserialize<LegendWidget>(ref cloneReader, newOptions);
                case "locate":
                    return JsonSerializer.Deserialize<LocateWidget>(ref cloneReader, newOptions);
                case "measurement":
                    return JsonSerializer.Deserialize<MeasurementWidget>(ref cloneReader, newOptions);
                case "popup":
                    return JsonSerializer.Deserialize<PopupWidget>(ref cloneReader, newOptions);
                case "scale-bar":
                    return JsonSerializer.Deserialize<ScaleBarWidget>(ref cloneReader, newOptions);
                case "search":
                    return JsonSerializer.Deserialize<SearchWidget>(ref cloneReader, newOptions);
                case "slider":
                    return JsonSerializer.Deserialize<SliderWidget>(ref cloneReader, newOptions);
                case "list-item-panel":
                    return JsonSerializer.Deserialize<ListItemPanelWidget>(ref cloneReader, newOptions);
                case "distance-measurement-2d":
                    return JsonSerializer.Deserialize<DistanceMeasurement2DWidget>(ref cloneReader, newOptions);
                case "zoom":
                    return JsonSerializer.Deserialize<ZoomWidget>(ref cloneReader, newOptions);
                case "card-view":
                    return JsonSerializer.Deserialize<CardViewWidget>(ref cloneReader, newOptions);
                case "value-picker-base-component":
                    return JsonSerializer.Deserialize<ValuePickerBaseComponentWidget>(ref cloneReader, newOptions);
                case "classic-view":
                    return JsonSerializer.Deserialize<ClassicViewWidget>(ref cloneReader, newOptions);
                case "feature-form":
                    return JsonSerializer.Deserialize<FeatureFormWidget>(ref cloneReader, newOptions);
                case "catalog-layer-list":
                    return JsonSerializer.Deserialize<CatalogLayerListWidget>(ref cloneReader, newOptions);
                case "feature-next":
                    return JsonSerializer.Deserialize<FeatureNextWidget>(ref cloneReader, newOptions);
                case "sketch":
                    return JsonSerializer.Deserialize<SketchWidget>(ref cloneReader, newOptions);
                case "feature-templates":
                    return JsonSerializer.Deserialize<FeatureTemplatesWidget>(ref cloneReader, newOptions);
                case "feature-table":
                    return JsonSerializer.Deserialize<FeatureTableWidget>(ref cloneReader, newOptions);
                case "table-list":
                    return JsonSerializer.Deserialize<TableListWidget>(ref cloneReader, newOptions);
                case "area-measurement-3d":
                    return JsonSerializer.Deserialize<AreaMeasurement3DWidget>(ref cloneReader, newOptions);
                case "basemap-gallery-item":
                    return JsonSerializer.Deserialize<BasemapGalleryItemWidget>(ref cloneReader, newOptions);
                case "binary-color-size-slider":
                    return JsonSerializer.Deserialize<BinaryColorSizeSliderWidget>(ref cloneReader, newOptions);
                case "building-explorer":
                    return JsonSerializer.Deserialize<BuildingExplorerWidget>(ref cloneReader, newOptions);
                case "classed-color-slider":
                    return JsonSerializer.Deserialize<ClassedColorSliderWidget>(ref cloneReader, newOptions);
                case "classed-size-slider":
                    return JsonSerializer.Deserialize<ClassedSizeSliderWidget>(ref cloneReader, newOptions);
                case "color-size-slider":
                    return JsonSerializer.Deserialize<ColorSizeSliderWidget>(ref cloneReader, newOptions);
                case "color-slider":
                    return JsonSerializer.Deserialize<ColorSliderWidget>(ref cloneReader, newOptions);
                case "coordinate-conversion":
                    return JsonSerializer.Deserialize<CoordinateConversionWidget>(ref cloneReader, newOptions);
                case "coordinate-conversion-next":
                    return JsonSerializer.Deserialize<CoordinateConversionNextWidget>(ref cloneReader, newOptions);
                case "daylight":
                    return JsonSerializer.Deserialize<DaylightWidget>(ref cloneReader, newOptions);
                case "direct-line-measurement-3d":
                    return JsonSerializer.Deserialize<DirectLineMeasurement3DWidget>(ref cloneReader, newOptions);
                case "directional-pad":
                    return JsonSerializer.Deserialize<DirectionalPadWidget>(ref cloneReader, newOptions);
                case "directions":
                    return JsonSerializer.Deserialize<DirectionsWidget>(ref cloneReader, newOptions);
                case "editor":
                    return JsonSerializer.Deserialize<EditorWidget>(ref cloneReader, newOptions);
                case "elevation-profile":
                    return JsonSerializer.Deserialize<ElevationProfileWidget>(ref cloneReader, newOptions);
                case "feature":
                    return JsonSerializer.Deserialize<FeatureWidget>(ref cloneReader, newOptions);
                case "feature-templates-legacy":
                    return JsonSerializer.Deserialize<FeatureTemplatesLegacyWidget>(ref cloneReader, newOptions);
                case "features":
                    return JsonSerializer.Deserialize<FeaturesWidget>(ref cloneReader, newOptions);
                case "features-next":
                    return JsonSerializer.Deserialize<FeaturesNextWidget>(ref cloneReader, newOptions);
                case "floor-filter":
                    return JsonSerializer.Deserialize<FloorFilterWidget>(ref cloneReader, newOptions);
                case "fullscreen":
                    return JsonSerializer.Deserialize<FullscreenWidget>(ref cloneReader, newOptions);
                case "graphics-legend":
                    return JsonSerializer.Deserialize<GraphicsLegendWidget>(ref cloneReader, newOptions);
                case "grid-controls":
                    return JsonSerializer.Deserialize<GridControlsWidget>(ref cloneReader, newOptions);
                case "heatmap-slider":
                    return JsonSerializer.Deserialize<HeatmapSliderWidget>(ref cloneReader, newOptions);
                case "histogram":
                    return JsonSerializer.Deserialize<HistogramWidget>(ref cloneReader, newOptions);
                case "histogram-range-slider":
                    return JsonSerializer.Deserialize<HistogramRangeSliderWidget>(ref cloneReader, newOptions);
                case "layer-list-next":
                    return JsonSerializer.Deserialize<LayerListNextWidget>(ref cloneReader, newOptions);
                case "line-of-sight":
                    return JsonSerializer.Deserialize<LineOfSightWidget>(ref cloneReader, newOptions);
                case "link-chart":
                    return JsonSerializer.Deserialize<LinkChartWidget>(ref cloneReader, newOptions);
                case "link-chart-layout-switcher":
                    return JsonSerializer.Deserialize<LinkChartLayoutSwitcherWidget>(ref cloneReader, newOptions);
                case "link-chart-nonspatial-visibility-toggle":
                    return JsonSerializer.Deserialize<LinkChartNonspatialVisibilityToggleWidget>(ref cloneReader,
                        newOptions);
                case "measurement-content":
                    return JsonSerializer.Deserialize<MeasurementContentWidget>(ref cloneReader, newOptions);
                case "navigation-toggle":
                    return JsonSerializer.Deserialize<NavigationToggleWidget>(ref cloneReader, newOptions);
                case "opacity-slider":
                    return JsonSerializer.Deserialize<OpacitySliderWidget>(ref cloneReader, newOptions);
                case "oriented-imagery-viewer":
                    return JsonSerializer.Deserialize<OrientedImageryViewerWidget>(ref cloneReader, newOptions);
                case "print":
                    return JsonSerializer.Deserialize<PrintWidget>(ref cloneReader, newOptions);
                case "scale-range-slider":
                    return JsonSerializer.Deserialize<ScaleRangeSliderWidget>(ref cloneReader, newOptions);
                case "search-result-renderer":
                    return JsonSerializer.Deserialize<SearchResultRendererWidget>(ref cloneReader, newOptions);
                case "shadow-cast":
                    return JsonSerializer.Deserialize<ShadowCastWidget>(ref cloneReader, newOptions);
                case "size-slider":
                    return JsonSerializer.Deserialize<SizeSliderWidget>(ref cloneReader, newOptions);
                case "slice":
                    return JsonSerializer.Deserialize<SliceWidget>(ref cloneReader, newOptions);
                case "slider-scale-range":
                    return JsonSerializer.Deserialize<SliderScaleRangeWidget>(ref cloneReader, newOptions);
                case "snapping-controls":
                    return JsonSerializer.Deserialize<SnappingControlsWidget>(ref cloneReader, newOptions);
                case "swipe":
                    return JsonSerializer.Deserialize<SwipeWidget>(ref cloneReader, newOptions);
                case "table-list-item-panel":
                    return JsonSerializer.Deserialize<TableListItemPanelWidget>(ref cloneReader, newOptions);
                case "time-slider":
                    return JsonSerializer.Deserialize<TimeSliderWidget>(ref cloneReader, newOptions);
                case "time-zone-label":
                    return JsonSerializer.Deserialize<TimeZoneLabelWidget>(ref cloneReader, newOptions);
                case "track":
                    return JsonSerializer.Deserialize<TrackWidget>(ref cloneReader, newOptions);
                case "utility-network-associations":
                    return JsonSerializer.Deserialize<UtilityNetworkAssociationsWidget>(ref cloneReader, newOptions);
                case "utility-network-trace":
                    return JsonSerializer.Deserialize<UtilityNetworkTraceWidget>(ref cloneReader, newOptions);
                case "utility-network-trace-analysis":
                    return JsonSerializer.Deserialize<UtilityNetworkTraceAnalysisWidget>(ref cloneReader, newOptions);
                case "utility-network-validate-network-topology":
                    return JsonSerializer.Deserialize<UtilityNetworkValidateNetworkTopologyWidget>(ref cloneReader,
                        newOptions);
                case "utility-network-validate-topology":
                    return JsonSerializer.Deserialize<UtilityNetworkValidateTopologyWidget>(ref cloneReader,
                        newOptions);
                case "value-picker":
                    return JsonSerializer.Deserialize<ValuePickerWidget>(ref cloneReader, newOptions);
                case "value-picker-legacy":
                    return JsonSerializer.Deserialize<ValuePickerLegacyWidget>(ref cloneReader, newOptions);
                case "version-management":
                    return JsonSerializer.Deserialize<VersionManagementWidget>(ref cloneReader, newOptions);
                case "version-management-service-item":
                    return JsonSerializer.Deserialize<VersionManagementServiceItemWidget>(ref cloneReader, newOptions);
                case "version-management-version-list":
                    return JsonSerializer.Deserialize<VersionManagementVersionListWidget>(ref cloneReader, newOptions);
                case "version-management-version-properties":
                    return JsonSerializer.Deserialize<VersionManagementVersionPropertiesWidget>(ref cloneReader,
                        newOptions);
                case "video":
                    return JsonSerializer.Deserialize<VideoWidget>(ref cloneReader, newOptions);
                case "video-player":
                    return JsonSerializer.Deserialize<VideoPlayerWidget>(ref cloneReader, newOptions);
                case "volume-measurement":
                    return JsonSerializer.Deserialize<VolumeMeasurementWidget>(ref cloneReader, newOptions);
                case "weather":
                    return JsonSerializer.Deserialize<WeatherWidget>(ref cloneReader, newOptions);
                case "attachments":
                    return JsonSerializer.Deserialize<AttachmentsWidget>(ref cloneReader, newOptions);
                case null:
                    break;
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, Widget value, JsonSerializerOptions options)
    {
        // The nested Serialize below starts a new write stack, which discards MaxDepth and cycle detection, so
        // the guard is what keeps a cyclic widget graph from overflowing the stack. See SerializationCycleGuard.
        if (SerializationCycleGuard.IsAlreadyWriting(value))
        {
            writer.WriteNullValue();

            return;
        }

        using IDisposable _ = SerializationCycleGuard.Enter(value, value.GetType().Name);

        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}
