namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<ITableListWidget>))]
public partial interface ITableListWidget
{
}