// Hand-maintained, and deferred to this file by [CodeGenerationIgnore]. ArcGIS 5.x declares
// WMTSLayer.serviceMode as an inline union rather than as a type named ServiceMode, so the exact
// wire literal is pinned on each member here and nowhere else. [CodeGenerationIgnore] is what keeps
// a regeneration off the file.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.servicemode">GeoBlazor Docs</a>
///     The service mode for the WMTS layer.
///     default "RESTful"
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WMTSLayer.html#serviceMode">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<ServiceMode>))]
[CodeGenerationIgnore]
public enum ServiceMode
{
#pragma warning disable CS1591
    [EnumMember(Value = "RESTful")]
    RESTful,
    [EnumMember(Value = "KVP")]
    KVP
#pragma warning restore CS1591
}