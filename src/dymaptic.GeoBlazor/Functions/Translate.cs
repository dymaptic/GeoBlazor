namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.translate">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="deltaX">
///     No description available.
/// </param>
/// <param name="deltaY">
///     No description available.
/// </param>
/// <param name="deltaZ">
///     No description available.
/// </param>
public delegate Task<ModifiedFeature[]> Translate(double deltaX,
    double deltaY,
    double? deltaZ);