namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<IFeatureReductionLayer>))]
public partial interface IFeatureReductionLayer
{

}