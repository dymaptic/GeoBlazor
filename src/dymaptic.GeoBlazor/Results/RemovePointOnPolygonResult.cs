namespace dymaptic.GeoBlazor.Results;

/// <summary>
///     Result of the <see cref="GeometryEngine.RemovePoint(Polygon, int, int, System.Threading.CancellationToken)" /> method.
/// </summary>
/// <param name="Polygon">
///     The resulting <see cref="Polygon" /> after the point has been removed.
/// </param>
/// <param name="Point">
///     The point that was removed from the polygon.
/// </param>
[CodeGenerationIgnore]
public record RemovePointOnPolygonResult(Polygon Polygon, Point Point);