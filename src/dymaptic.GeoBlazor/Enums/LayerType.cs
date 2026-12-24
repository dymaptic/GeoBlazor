// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares the
// layer `type` values as an open inline union rather than as a type named LayerType, so the exact
// wire literal is pinned on each member here and nowhere else. [CodeGenerationIgnore] is what keeps
// a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     An enum of all the possible ArcGIS Layer types.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<LayerType>))]
[CodeGenerationIgnore]
public enum LayerType
{
#pragma warning disable CS1591
    [EnumMember(Value = "annotation-feature")]
    AnnotationFeature,
    [EnumMember(Value = "base-dynamic")]
    BaseDynamic,
    [EnumMember(Value = "base-elevation")]
    BaseElevation,
    [EnumMember(Value = "base-tile")]
    BaseTile,
    [EnumMember(Value = "bing-maps")]
    BingMaps,
    [EnumMember(Value = "building-scene")]
    BuildingScene,
    [EnumMember(Value = "catalog-dynamic-group")]
    CatalogDynamicGroup,
    [EnumMember(Value = "catalog-footprint")]
    CatalogFootprint,
    [EnumMember(Value = "catalog")]
    Catalog,
    [EnumMember(Value = "csv")]
    CSV,
    [EnumMember(Value = "dimension")]
    Dimension,
    [EnumMember(Value = "dimension-feature")]
    DimensionFeature,
    [EnumMember(Value = "elevation")]
    Elevation,
    [EnumMember(Value = "feature")]
    Feature,
    [EnumMember(Value = "gaussian-splat")]
    GaussianSplat,
    [EnumMember(Value = "geojson")]
    GeoJSON,
    [EnumMember(Value = "geo-rss")]
    GeoRSS,
    [EnumMember(Value = "graphics")]
    Graphics,
    [EnumMember(Value = "group")]
    Group,
    [EnumMember(Value = "imagery")]
    Imagery,
    [EnumMember(Value = "imagery-tile")]
    ImageryTile,
    [EnumMember(Value = "integrated-mesh-3dtiles")]
    IntegratedMesh3DTiles,
    [EnumMember(Value = "integrated-mesh")]
    IntegratedMesh,
    [EnumMember(Value = "kml")]
    KML,
    [EnumMember(Value = "knowledge-graph-sublayer")]
    KnowledgeGraphSublayer,
    [EnumMember(Value = "knowledge-graph")]
    KnowledgeGraph,
    [EnumMember(Value = "line-of-sight")]
    LineOfSight,
    [EnumMember(Value = "link-chart")]
    LinkChart,
    [EnumMember(Value = "map-image")]
    MapImage,
    [EnumMember(Value = "map-notes")]
    MapNotes,
    [EnumMember(Value = "media")]
    Media,
    [EnumMember(Value = "multiple-parameter-value-feature-record-set")]
    MultipleParameterValueFeatureRecordSet,
    [EnumMember(Value = "multiple-parameter-value-raster-data")]
    MultipleParameterValueRasterData,
    [EnumMember(Value = "ogc-feature")]
    OGCFeature,
    [EnumMember(Value = "open-street-map")]
    OpenStreetMap,
    [EnumMember(Value = "oriented-imagery")]
    OrientedImagery,
    [EnumMember(Value = "parquet")]
    Parquet,
    [EnumMember(Value = "point-cloud")]
    PointCloud,
    [EnumMember(Value = "route")]
    Route,
    [EnumMember(Value = "scene")]
    Scene,
    [EnumMember(Value = "single-parameter-value-feature-record-set")]
    SingleParameterValueFeatureRecordSet,
    [EnumMember(Value = "single-parameter-value-raster-data")]
    SingleParameterValueRasterData,
    [EnumMember(Value = "stream")]
    Stream,
    [EnumMember(Value = "subtype-group")]
    SubtypeGroup,
    [EnumMember(Value = "tile")]
    Tile,
    [EnumMember(Value = "unknown")]
    Unknown,
    [EnumMember(Value = "unsupported")]
    Unsupported,
    [EnumMember(Value = "vector-tile")]
    VectorTile,
    [EnumMember(Value = "video")]
    Video,
    [EnumMember(Value = "viewshed")]
    Viewshed,
    [EnumMember(Value = "voxel")]
    Voxel,
    [EnumMember(Value = "wcs")]
    WCS,
    [EnumMember(Value = "web-tile")]
    WebTile,
    [EnumMember(Value = "wfs")]
    WFS,
    [EnumMember(Value = "wms")]
    WMS,
    [EnumMember(Value = "wmts")]
    WMTS,

    [Obsolete("Use KnowledgeGraphSublayer instead.")]
    KnowledgeGraphSub = KnowledgeGraphSublayer
#pragma warning restore CS1591
}