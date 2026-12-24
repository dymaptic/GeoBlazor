namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of route that is output by the <see cref="RouteService.Solve" /> method.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<OutputLines>))]
[CodeGenerationIgnore]
public enum OutputLines
{
    /// <summary>
    ///     Do not return any shapes for the routes.
    /// </summary>
    [EnumMember(Value = "none")]
    None,
    /// <summary>
    ///     Return a straight line between the stops.
    /// </summary>
    [EnumMember(Value = "straight")]
    Straight,
    /// <summary>
    ///     Return the exact shape of the resulting route that is based on the underlying streets.
    /// </summary>
    [EnumMember(Value = "true-shape")]
    TrueShape,
    /// <summary>
    ///     Return the exact shape of the resulting route that is based on the underlying streets and include route measurements that keep track of the cumulative travel time or travel distance along the route relative to the first stop.
    /// </summary>
    [EnumMember(Value = "true-shape-with-measure")]
    TrueShapeWithMeasure
}