namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.gamepadleftstickmode">GeoBlazor Docs</a>
///     This setting controls the behavior of forward and back movement of the left stick.
///     default "list"
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-navigation-gamepad-GamepadSettings.html#mode">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<GamepadLeftStickMode>))]
public enum GamepadLeftStickMode
{
#pragma warning disable CS1591
    [EnumMember(Value = "pan")]
    Pan,
    [EnumMember(Value = "zoom")]
    Zoom
#pragma warning restore CS1591
}