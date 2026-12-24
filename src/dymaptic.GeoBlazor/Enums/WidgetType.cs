namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     An enum of all the possible ArcGIS Widget types.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<WidgetType>))]
[CodeGenerationIgnore]
public enum WidgetType
{
#pragma warning disable CS1591
    [EnumMember(Value = "area-measurement-2d")]
    AreaMeasurement2D,
    [EnumMember(Value = "area-measurement-3d")]
    AreaMeasurement3D,
    [EnumMember(Value = "attachments")]
    Attachments,
    [EnumMember(Value = "attribution")]
    Attribution,
    [EnumMember(Value = "basemap-gallery")]
    BasemapGallery,
    [EnumMember(Value = "basemap-layer-list")]
    BasemapLayerList,
    [EnumMember(Value = "basemap-toggle")]
    BasemapToggle,
    [EnumMember(Value = "binary-color-size-slider")]
    BinaryColorSizeSlider,
    [EnumMember(Value = "bookmarks")]
    Bookmarks,
    [EnumMember(Value = "building-explorer")]
    BuildingExplorer,
    [EnumMember(Value = "button-menu")]
    ButtonMenu,
    [EnumMember(Value = "card-view")]
    CardView,
    [EnumMember(Value = "catalog-layer-list")]
    CatalogLayerList,
    [EnumMember(Value = "classed-color-slider")]
    ClassedColorSlider,
    [EnumMember(Value = "classed-size-slider")]
    ClassedSizeSlider,
    [EnumMember(Value = "classic-view")]
    ClassicView,
    [EnumMember(Value = "color-size-slider")]
    ColorSizeSlider,
    [EnumMember(Value = "color-slider")]
    ColorSlider,
    [EnumMember(Value = "compass")]
    Compass,
    [EnumMember(Value = "coordinate-conversion")]
    CoordinateConversion,
    [EnumMember(Value = "daylight")]
    Daylight,
    [EnumMember(Value = "directional-pad")]
    DirectionalPad,
    [EnumMember(Value = "directions")]
    Directions,
    [EnumMember(Value = "direct-line-measurement-3d")]
    DirectLineMeasurement3D,
    [EnumMember(Value = "distance-measurement-2d")]
    DistanceMeasurement2D,
    [EnumMember(Value = "editor")]
    Editor,
    [EnumMember(Value = "elevation-profile")]
    ElevationProfile,
    [EnumMember(Value = "expand")]
    Expand,
    [EnumMember(Value = "feature")]
    Feature,
    [EnumMember(Value = "feature-form")]
    FeatureForm,
    [EnumMember(Value = "feature-next")]
    FeatureNext,
    [EnumMember(Value = "features")]
    Features,
    [EnumMember(Value = "feature-table")]
    FeatureTable,
    [EnumMember(Value = "feature-templates")]
    FeatureTemplates,
    [EnumMember(Value = "floor-filter")]
    FloorFilter,
    [EnumMember(Value = "fullscreen")]
    Fullscreen,
    [EnumMember(Value = "graphics-legend")]
    GraphicsLegend,
    [EnumMember(Value = "grid-controls")]
    GridControls,
    [EnumMember(Value = "heatmap-slider")]
    HeatmapSlider,
    [EnumMember(Value = "histogram")]
    Histogram,
    [EnumMember(Value = "histogram-range-slider")]
    HistogramRangeSlider,
    [EnumMember(Value = "home")]
    Home,
    [EnumMember(Value = "layer-list")]
    LayerList,
    [EnumMember(Value = "line-of-sight")]
    LineOfSight,
    [EnumMember(Value = "link-chart")]
    LinkChart,
    [EnumMember(Value = "list-item-panel")]
    ListItemPanel,
    [EnumMember(Value = "legend")]
    Legend,
    [EnumMember(Value = "link-chart-widget")]
    LinkChartWidget,
    [EnumMember(Value = "locate")]
    Locate,
    [EnumMember(Value = "measurement")]
    Measurement,
    [EnumMember(Value = "navigation-toggle")]
    NavigationToggle,
    [EnumMember(Value = "opacity-slider")]
    OpacitySlider,
    [EnumMember(Value = "oriented-imagery-viewer")]
    OrientedImageryViewer,
    [EnumMember(Value = "popup")]
    Popup,
    [EnumMember(Value = "print")]
    Print,
    [EnumMember(Value = "scale-bar")]
    ScaleBar,
    [EnumMember(Value = "scale-range-slider")]
    ScaleRangeSlider,
    [EnumMember(Value = "search")]
    Search,
    [EnumMember(Value = "search-result-renderer")]
    SearchResultRenderer,
    [EnumMember(Value = "shadow-cast")]
    ShadowCast,
    [EnumMember(Value = "size-slider")]
    SizeSlider,
    [EnumMember(Value = "sketch")]
    Sketch,
    [EnumMember(Value = "slice")]
    Slice,
    [EnumMember(Value = "slider")]
    Slider,
    [EnumMember(Value = "snapping-controls")]
    SnappingControls,
    [EnumMember(Value = "swipe")]
    Swipe,
    [EnumMember(Value = "table-list")]
    TableList,
    [EnumMember(Value = "table-list-item-panel")]
    TableListItemPanel,
    [EnumMember(Value = "time-slider")]
    TimeSlider,
    [EnumMember(Value = "time-zone-label")]
    TimeZoneLabel,
    [EnumMember(Value = "track")]
    Track,
    [EnumMember(Value = "utility-network-associations")]
    UtilityNetworkAssociations,
    [EnumMember(Value = "utility-network-trace")]
    UtilityNetworkTrace,
    [EnumMember(Value = "utility-network-validate-topology")]
    UtilityNetworkValidateTopology,
    [EnumMember(Value = "value-picker")]
    ValuePicker,
    [EnumMember(Value = "value-picker-base-component")]
    ValuePickerBaseComponent,
    [EnumMember(Value = "version-management")]
    VersionManagement,
    [EnumMember(Value = "video")]
    Video,
    [EnumMember(Value = "video-player")]
    VideoPlayer,
    [EnumMember(Value = "weather")]
    Weather,
    [EnumMember(Value = "zoom")]
    Zoom,
    [EnumMember(Value = "batch-attribute-form")]
    BatchAttributeForm,
    [EnumMember(Value = "basemap-gallery-item")]
    BasemapGalleryItem,
    [EnumMember(Value = "link-chart-layout-switcher")]
    LinkChartLayoutSwitcher,
    [EnumMember(Value = "measurement-content")]
    MeasurementContent,
    [EnumMember(Value = "version-management-service-item")]
    VersionManagementServiceItem,
    [EnumMember(Value = "version-management-version-list")]
    VersionManagementVersionList,
    [EnumMember(Value = "version-management-version-properties")]
    VersionManagementVersionProperties,
    [EnumMember(Value = "coordinate-conversion-next")]
    CoordinateConversionNext,
    [EnumMember(Value = "feature-templates-legacy")]
    FeatureTemplatesLegacy,
    [EnumMember(Value = "features-next")]
    FeaturesNext,
    [EnumMember(Value = "layer-list-next")]
    LayerListNext,
    [EnumMember(Value = "link-chart-nonspatial-visibility-toggle")]
    LinkChartNonspatialVisibilityToggle,
    [EnumMember(Value = "slider-scale-range")]
    SliderScaleRange,
    [EnumMember(Value = "utility-network-trace-analysis")]
    UtilityNetworkTraceAnalysis,
    [EnumMember(Value = "utility-network-validate-network-topology")]
    UtilityNetworkValidateNetworkTopology,
    [EnumMember(Value = "value-picker-legacy")]
    ValuePickerLegacy,
    [EnumMember(Value = "volume-measurement")]
    VolumeMeasurement,

    [Obsolete("Use Fullscreen instead.")]
    FullScreen = Fullscreen,
#pragma warning restore CS1591
}
