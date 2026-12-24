namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The return object of the <see cref="LabelGenerator.GetClusterLabelSchemes"/> or <see cref="LabelGenerator.GetBinLabelSchemes"/> methods.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-labels-clusters.html#Schemes">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
/// <param name="PrimaryScheme">
///     Includes the primary labeling scheme suggested for the input layer's clusters.
/// </param>
/// <param name="SecondarySchemes">
///     Includes secondary labeling schemes suggested for the input layer's clusters.
/// </param>
public record LabelSchemes(LabelScheme? PrimaryScheme, IReadOnlyCollection<LabelScheme> SecondarySchemes);