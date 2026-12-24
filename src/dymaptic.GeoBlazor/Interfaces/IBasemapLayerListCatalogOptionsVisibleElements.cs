namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<IBasemapLayerListCatalogOptionsVisibleElements>))]
public partial interface IBasemapLayerListCatalogOptionsVisibleElements : IMapComponent
{

}