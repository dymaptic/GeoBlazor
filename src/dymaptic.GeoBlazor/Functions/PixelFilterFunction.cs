namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.pixelfilterfunction">GeoBlazor Docs</a>
///     Function definition for the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/ImageryLayer/#pixelFilter">ImageryLayer.pixelFilter</a> property.
///     See the example snippet in the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/ImageryLayer/#pixelFilter">ImageryLayer.pixelFilter</a>
///     documentation for more details.
///     <para><a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/support/PixelBlock/#pixels">PixelBlock.pixels</a> in and their values in the layer.</para>
/// </summary>
/// <param name="pixelData">
///     No description available.
/// </param>
public delegate Task PixelFilterFunction(PixelData pixelData);

