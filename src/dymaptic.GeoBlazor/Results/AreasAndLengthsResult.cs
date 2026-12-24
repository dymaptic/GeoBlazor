namespace dymaptic.GeoBlazor.Results;

/// <summary>
///     The result of ArcGIS <c>geometryService</c>'s areas-and-lengths operation.
/// </summary>
/// <remarks>
///     Hand-written for now. `CustomGenerationRules.json` already maps a method's return type to this
///     name, so the generator should emit it once the parser supplies the ArcGIS definition. Until then this
///     declaration is what compiles, and it is marked so a regeneration leaves it alone.
/// </remarks>
[CodeGenerationIgnore]
public partial record AreasAndLengthsResult;
