// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS declares no type
// named Role, so the exact wire literal is pinned on each member here and nowhere else.
// [CodeGenerationIgnore] is what keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.role">GeoBlazor Docs</a>
///     Indicates whether the table participating in the relationship is the origin or destination table.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<Role>))]
[CodeGenerationIgnore]
public enum Role
{
#pragma warning disable CS1591
    [EnumMember(Value = "origin")]
    Origin,
    [EnumMember(Value = "destination")]
    Destination
#pragma warning restore CS1591
}