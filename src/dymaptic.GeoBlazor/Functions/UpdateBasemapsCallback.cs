namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.updatebasemapscallback">GeoBlazor Docs</a>
///     This function is used by the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/BasemapGallery/support/PortalBasemapsSource/#updateBasemapsCallback">PortalBasemapsSource.updateBasemapsCallback</a> property for
///     updating basemaps after being fetched and filtered.
///     <para>_Support for asynchronous update functions was added at version 4.29._</para>
/// </summary>
/// <param name="items">
///     No description available.
/// </param>
public delegate Task<Basemap[]> UpdateBasemapsCallback(IReadOnlyCollection<Basemap> items);

