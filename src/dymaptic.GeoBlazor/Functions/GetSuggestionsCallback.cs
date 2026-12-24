namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getsuggestionscallback">GeoBlazor Docs</a>
///     Function definition for the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Search/SearchSource/#getSuggestions">SearchSource.getSuggestions</a> property.
/// </summary>
/// <param name="suggestTerm">
///     Indicates search term used to find a suggestion.
/// </param>
/// <param name="maxSuggestions">
///     Indicates the maximum number of suggestions to return for the widget's input.
/// </param>
/// <param name="options">
///     No description available.
/// </param>
public delegate Task<SuggestResult[]> GetSuggestionsCallback(string suggestTerm,
    double? maxSuggestions,
    AbortOptions? options);

