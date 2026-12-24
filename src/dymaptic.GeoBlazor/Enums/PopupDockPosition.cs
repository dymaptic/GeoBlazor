namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Dock position in the View.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PopupDockPosition>))]
public enum PopupDockPosition
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto")]
    Auto,
    [EnumMember(Value = "top-center")]
    TopCenter,
    [EnumMember(Value = "top-right")]
    TopRight,
    [EnumMember(Value = "top-left")]
    TopLeft,
    [EnumMember(Value = "bottom-left")]
    BottomLeft,
    [EnumMember(Value = "bottom-center")]
    BottomCenter,
    [EnumMember(Value = "bottom-right")]
    BottomRight
#pragma warning restore CS1591
}