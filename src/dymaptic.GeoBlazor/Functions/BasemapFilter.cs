namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.basemapfilter">GeoBlazor Docs</a>
///     This function is used by the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/BasemapGallery/support/PortalBasemapsSource/#filterFunction">PortalBasemapsSource.filterFunction</a> property to filter
///     basemaps after they are fetched from the Portal.
///     <para>_Support for asynchronous filter functions was added at version 4.27._</para>
/// </summary>
/// <param name="item">
///     No description available.
/// </param>
/// <param name="index">
///     No description available.
/// </param>
/// <param name="array">
///     No description available.
/// </param>
public delegate Task<bool> BasemapFilter(Basemap item,
    int index,
    IReadOnlyCollection<Basemap> array);

