namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.inputparser">GeoBlazor Docs</a>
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
public delegate Task<double> InputParser(string value,
    InputParserType? type,
    int? index);