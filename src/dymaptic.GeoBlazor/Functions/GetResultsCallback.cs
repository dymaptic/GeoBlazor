namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getresultscallback">GeoBlazor Docs</a>
///     Function definition for the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Search/SearchSource/#getResults">SearchSource.getResults</a> property.
/// </summary>
/// <param name="exactMatch">
///     The key field used to find the result.
/// </param>
/// <param name="location">
///     The location value used by the Search.
/// </param>
/// <param name="maxResults">
///     Indicates the maximum number of search results to return.
/// </param>
/// <param name="suggestResult">
///     Indicates the Suggest Result that triggered the search for a result.
/// </param>
/// <param name="options">
///     No description available.
/// </param>
public delegate Task<SearchResult[]> GetResultsCallback(bool? exactMatch,
    Point? location,
    double? maxResults,
    SuggestResult suggestResult,
    AbortOptions? options);

