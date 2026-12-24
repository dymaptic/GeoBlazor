namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The type of masking to perform.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<SceneFilterSpatialRelationship>))]
public enum SceneFilterSpatialRelationship
{
#pragma warning disable CS1591
    [EnumMember(Value = "disjoint")]
    Disjoint,
    [EnumMember(Value = "contains")]
    Contains
#pragma warning restore CS1591
}