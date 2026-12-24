namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     Interface for the feature reduction classes: binning, clustering and selection.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureReduction.html">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[JsonConverter(typeof(MultiTypeConverter<IFeatureReduction>))]
public interface IFeatureReduction : IMapComponent
{
    // Add custom code to this file to override generated code
}