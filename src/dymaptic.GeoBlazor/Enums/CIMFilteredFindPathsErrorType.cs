namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Why a filtered find-paths operation failed.
/// </summary>
/// <remarks>
///     Hand-written for now. The generator's rules already describe this enum — a
///     `JsUnionTypes` entry with `EnumName: CIMFilteredFindPathsErrorType` in `CustomGenerationRules.json` — so
///     it should be emitted from the ArcGIS definitions once the parser supplies them. Until then this
///     declaration is what compiles, and it is marked so a regeneration leaves it alone.
/// </remarks>
[CodeGenerationIgnore]
public enum CIMFilteredFindPathsErrorType
{
    /// <summary>
    ///     No error occurred.
    /// </summary>
    None
}
