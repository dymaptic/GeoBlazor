namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class Circle
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The center point of the circle.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-Circle.html#center">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    [RequiredProperty]
    public Point? Center { get; set; }

    /// <summary>
    ///     The radius of the circle.
    ///     default 1000
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-Circle.html#radius">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    [RequiredProperty]
    public double? Radius { get; set; }

    /// <summary>
    ///     This value defines the number of points along the curve of the circle.
    ///     default 60
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-Circle.html#numberOfPoints">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public int? NumberOfPoints { get; set; }

    /// <inheritdoc />
    public override GeometrySerializationRecord ToProtobuf()
    {
        return new GeometrySerializationRecord(Id.ToString(), Type.ToWireValue(),
            Extent?.ToProtobuf(),
            SpatialReference?.ToProtobuf())
        {
            // A circle's shape is center plus radius; it has no rings of its own until ArcGIS tessellates
            // it. An empty array here reaches the JavaScript ring builder as `rings: []`, which it used to
            // crash on, so an untessellated circle sends no rings at all.
            Rings = Rings.Count > 0 ? Rings.Select(p => p.ToProtobuf()).ToArray() : null,
            HasM = HasM,
            HasZ = HasZ,
            Center = Center?.ToProtobuf(),
            Geodesic = Geodesic,
            NumberOfPoints = NumberOfPoints,
            Radius = Radius,
            RadiusUnit = RadiusUnit?.ToWireValue()
        };
    }
}