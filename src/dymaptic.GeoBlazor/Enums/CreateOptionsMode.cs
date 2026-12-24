namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Available modes for graphics to be created.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<CreateOptionsMode>))]
public enum CreateOptionsMode
{
#pragma warning disable CS1591
    [EnumMember(Value = "hybrid")]
    Hybrid,
    [EnumMember(Value = "freehand")]
    Freehand,
    [EnumMember(Value = "click")]
    Click
#pragma warning restore CS1591
}