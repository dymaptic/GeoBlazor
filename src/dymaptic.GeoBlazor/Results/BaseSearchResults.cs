namespace dymaptic.GeoBlazor.Results;

/// <remarks>
///     Abstract record with no concrete arm on the GeoBlazor surface. <c>SearchResults</c> and
///     <c>SuggestResults</c> narrow <c>Source</c> from <c>SearchSource</c> to <c>ISupportedSearchSource</c>,
///     and a record's positional parameter cannot change type in a derived record, so the generator drops
///     the base clause and neither record derives from this one. A multi-type converter on this base would
///     have no candidate to select, so this base is serialization-only: it is never declared as a property
///     or return type, and a payload that names it cannot be resolved. GeoBlazor issue #126.
/// </remarks>
public partial record BaseSearchResults;
