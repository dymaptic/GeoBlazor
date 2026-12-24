namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getresultshandler">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="exactMatch">
///     Indicates whether the search should return only exact matches for the query.
/// </param>
/// <param name="location">
///     Specifies the geographic point location for the search operation.
/// </param>
/// <param name="maxResults">
///     Defines the maximum number of results to return from the search.
/// </param>
/// <param name="sourceIndex">
///     Represents the index of the search source being used for the operation.
/// </param>
/// <param name="spatialReference">
///     Specifies the spatial reference system for the search results.
/// </param>
/// <param name="suggestResult">
///     Contains the search suggestion result that triggered the get results operation.
/// </param>
public delegate Task<SearchResult[]> GetResultsHandler(bool? exactMatch,
    Point? location,
    double? maxResults,
    int? sourceIndex,
    SpatialReference? spatialReference,
    SearchSuggestResult suggestResult);