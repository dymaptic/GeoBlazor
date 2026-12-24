namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<IFeatureLayerBase>))]
public partial interface IFeatureLayerBase
{

}