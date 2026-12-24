namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.trackpositionfilterfunction">GeoBlazor Docs</a>
///     param args - An object containing the position to be filtered.
///     since 5.0
/// </summary>
/// <param name="args">
///     No description available.
/// </param>
public delegate Task<bool> TrackPositionFilterFunction(TrackPositionFilterFunctionArg args);

