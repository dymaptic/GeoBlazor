namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<IGoTo>))]
public partial interface IGoTo
{
}