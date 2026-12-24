namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     A base class for barriers to restrict travel along a street network when using a RouteLayer.
/// </summary>
/// <remarks>
///     Abstract record with concrete arms (<see cref="PointBarrier" />, <see cref="PolygonBarrier" />, and
///     <see cref="PolylineBarrier" />). <see cref="MultiTypeConverter{T}" /> selects the arm from the
///     <c>type</c> discriminator each arm declares through <see cref="Type" />, which is what lets a payload
///     that names this base resolve to the barrier it describes. GeoBlazor issue #126.
/// </remarks>
[JsonConverter(typeof(MultiTypeConverter<Barrier>))]
public abstract record Barrier
{
    /// <summary>
    ///     The type of barrier
    /// </summary>
    public abstract string Type { get; }
}