namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.labelformatter">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="value">
///     No description available.
/// </param>
/// <param name="type">
///     No description available.
/// </param>
/// <param name="index">
///     No description available.
/// </param>
public delegate Task<string> LabelFormatter(double value,
    string? type,
    int? index);