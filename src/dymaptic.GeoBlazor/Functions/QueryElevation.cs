namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.queryelevation">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="geometry">
///     No description available.
/// </param>
/// <param name="options">
///     No description available.
/// </param>
public delegate Task<ElevationLayerElevationQueryResult> QueryElevation(Geometry geometry,
    QueryElevationOptions? options);