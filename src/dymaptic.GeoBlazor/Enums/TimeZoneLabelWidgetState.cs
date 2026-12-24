namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.timezonelabelwidgetstate">GeoBlazor Docs</a>
///     The state of the widget.
///     default "disabled"
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-TimeZoneLabel.html#state">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<TimeZoneLabelWidgetState>))]
public enum TimeZoneLabelWidgetState
{
#pragma warning disable CS1591
    [EnumMember(Value = "disabled")]
    Disabled,
    [EnumMember(Value = "ready")]
    Ready
#pragma warning restore CS1591
}