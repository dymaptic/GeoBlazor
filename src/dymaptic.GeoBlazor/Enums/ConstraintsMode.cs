namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.constraintsmode">GeoBlazor Docs</a>
///     Constraint mode for camera tilt and altitude in a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#constraints">SceneView constraint</a>.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-SceneView.html#constraints">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ConstraintsMode>))]
public enum ConstraintsMode
{
#pragma warning disable CS1591
    [EnumMember(Value = "auto")]
    Auto,
    [EnumMember(Value = "manual")]
    Manual
#pragma warning restore CS1591
}