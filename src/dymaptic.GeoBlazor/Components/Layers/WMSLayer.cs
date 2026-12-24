namespace dymaptic.GeoBlazor.Components.Layers;

public partial class WMSLayer
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override LayerType Type => LayerType.WMS;

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Layers.WMSLayer.html#wmslayerfetchimage-method">GeoBlazor Docs</a>
    ///     Fetching the WMS image content as a string.     
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WMSLayer.html#fetchImage">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="extent">
    ///     The extent of the view.
    /// </param>
    /// <param name="width">
    ///     The width of the view in pixels.
    /// </param>
    /// <param name="height">
    ///     The height of the view in pixels.
    /// </param>
    /// <param name="options">
    ///     - options.pixelRatio: The ratio of the resolution in physical pixels of the image to the resolution it will be displayed at.
    ///     - options.timeExent: The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-time-TimeExtent.html">TimeExtent</a> of the exported image.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    ///
    public async Task<string?> FetchImageHtmlAsString(Extent extent,
        int width,
        int height,
        WMSLayerFetchImageOptions options,
        CancellationToken cancellationToken = default)
    {
        // This body is hand-written, so it does not get the generator's load step. A layer declared outside a view has
        // no JavaScript object until Load builds one, and this body then reads the AbortManager that only Load
        // creates (issue #1129).
        await Load(cancellationToken);

        if (CoreJsModule is null)
        {
            return null;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return null;
        }

        IJSObjectReference abortSignal = await AbortManager!.CreateAbortSignal(cancellationToken);

        string? result = await JsComponentReference!.InvokeAsync<string?>("fetchImageAsString",
            CancellationTokenSource.Token,
            extent,
            width,
            height,

            // ArcGIS 4.x spelled this option `timeExent`; 5.x corrected it to `timeExtent`.
            new
            {
                rotation = options.Rotation,
                pixelRatio = options.PixelRatio,
                timeExtent = options.TimeExtent,
                signal = abortSignal
            });

        await AbortManager.DisposeAbortController(cancellationToken);

        return result;
    }
}