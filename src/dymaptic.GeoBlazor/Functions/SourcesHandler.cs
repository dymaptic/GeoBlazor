namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.sourceshandler">GeoBlazor Docs</a>
///     param options - The options object.
/// </summary>
/// <param name="options">
///     No description available.
/// </param>
public delegate Task<ISupportedSearchSource[]> SourcesHandler(SourcesHandlerOptions options);

