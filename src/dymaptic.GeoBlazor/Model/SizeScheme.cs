namespace dymaptic.GeoBlazor.Model;

/// <summary>
///    The base record for size schemes used by smart-mapping size visual variables. Concrete schemes
///    (<c>SizeSchemeForPoint</c>, <c>SizeSchemeForPolyline</c>, and <c>SizeSchemeForPolygon</c>) define
///    the sizing applied to a renderer for each geometry type.
/// </summary>
[JsonConverter(typeof(SizeSchemeConverter))]
public abstract partial record SizeScheme;