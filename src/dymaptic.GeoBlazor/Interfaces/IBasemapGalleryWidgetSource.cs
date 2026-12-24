namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(BasemapGallerySourceConverter))]
public partial interface IBasemapGalleryWidgetSource : IMapComponent
{
}