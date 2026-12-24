namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<IFormTemplate>))]
public partial interface IFormTemplate
{

}