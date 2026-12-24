// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS declares no type
// named Cardinality, so the exact wire literal is pinned on each member here and nowhere else.
// [CodeGenerationIgnore] is what keeps a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.cardinality">GeoBlazor Docs</a>
///     The cardinality which specifies the number of objects in the origin FeatureLayer related to the number of objects in the destination FeatureLayer. Please see the Desktop help for additional information on cardinality.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<Cardinality>))]
[CodeGenerationIgnore]
public enum Cardinality
{
#pragma warning disable CS1591
    [EnumMember(Value = "one-to-one")]
    OneToOne,
    [EnumMember(Value = "one-to-many")]
    OneToMany,
    [EnumMember(Value = "many-to-many")]
    ManyToMany
#pragma warning restore CS1591
}