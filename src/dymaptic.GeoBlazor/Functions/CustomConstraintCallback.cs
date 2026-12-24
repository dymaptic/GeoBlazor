namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.customconstraintcallback">GeoBlazor Docs</a>
///     A callback implementing a minimal snapping-like constraint for
///     interactive handles.
/// </summary>
/// <param name="point">
///     No description available.
/// </param>
/// <param name="context">
///     No description available.
/// </param>
public delegate Task<Point> CustomConstraintCallback(Point point,
    CustomConstraintContext context);

