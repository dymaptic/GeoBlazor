namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Contains a suggested labelingInfo to be set on the layer's featureReduction.labelingInfo.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-labels-clusters.html#Scheme">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="Name">
///     The name of the generated cluster labeling scheme. This can be used in the UI of web map authoring apps.
/// </param>
/// <param name="FieldName">
///     The name of the aggregate field the labeling scheme is based on. This can be used in the UI of web map authoring apps.
/// </param>
/// <param name="LabelingInfo">
///     An array of LabelClass objects to set on the layer's featureReduction.labelingInfo property.
/// </param>
/// <param name="ClusterMinSize">
///     The suggested featureReduction.clusterMinSize required to fit labels within clusters.
/// </param>
public record LabelScheme(
    string Name,
    string FieldName,
    IReadOnlyCollection<LabelClass> LabelingInfo,
    double? ClusterMinSize);