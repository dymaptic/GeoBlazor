namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The legend style layout when there are multiple legends <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Legend.html#style">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<LegendStyleLayout>))]
public enum LegendStyleLayout
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto")]
    Auto,
    [EnumMember(Value = "side-by-side")]
    SideBySide,
    [EnumMember(Value = "stack")]
    Stack
#pragma warning restore CS1591
}