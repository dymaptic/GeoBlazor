namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getsuggestionsparameters">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="suggestTerm">
///     Gets or sets the search term string used to generate location suggestions from the geocoding service.
/// </param>
/// <param name="maxSuggestions">
///     Gets or sets the maximum number of suggestions to return from the geocoding service.
/// </param>
/// <param name="sourceIndex">
///     Gets or sets the index of the specific locator source to use for generating suggestions.
/// </param>
/// <param name="spatialReference">
///     Gets or sets the spatial reference system for the returned suggestion geometries.
/// </param>
public delegate Task<SearchSuggestResult[]> GetSuggestionsParameters(string suggestTerm,
    double? maxSuggestions,
    int? sourceIndex,
    SpatialReference? spatialReference);