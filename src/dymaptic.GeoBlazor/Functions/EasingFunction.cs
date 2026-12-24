namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.easingfunction">GeoBlazor Docs</a>
///     User provided easing function. The function receives a normalized time between 0 and
///     1 as input and should provide a transformed normalized time between 0 and 1 as output.
/// </summary>
/// <param name="t">
///     No description available.
/// </param>
/// <param name="duration">
///     No description available.
/// </param>
public delegate Task<double> EasingFunction(double t,
    double duration);

