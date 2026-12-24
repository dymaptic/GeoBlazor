namespace dymaptic.GeoBlazor.Model;

/// <remarks>
///     Abstract record with no concrete arm on the GeoBlazor surface. <c>SearchResponse</c> and
///     <c>SuggestResponse</c> narrow <c>NumResults</c> from <c>double</c> to <c>int</c>, and a record's
///     positional parameter cannot change type in a derived record, so the generator drops the base clause
///     and neither record derives from this one. A multi-type converter on this base would have no candidate
///     to select, so this base is serialization-only: it is never declared as a property or return type, and
///     a payload that names it cannot be resolved. GeoBlazor issue #126.
/// </remarks>
public partial record BaseSearchResponse
{
    // Add custom code to this file to override generated code
}
