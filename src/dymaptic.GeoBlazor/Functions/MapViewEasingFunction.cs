namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.mapvieweasingfunction">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="t">
///     No description available.
/// </param>
/// <param name="duration">
///     No description available.
/// </param>
public delegate Task<double> MapViewEasingFunction(double t,
    double duration);