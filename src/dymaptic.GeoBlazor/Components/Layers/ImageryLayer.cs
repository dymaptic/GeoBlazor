namespace dymaptic.GeoBlazor.Components.Layers;

public partial class ImageryLayer
{
    /// <inheritdoc />
    public override LayerType Type => LayerType.Imagery;

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();

    /// <summary>
    ///     The tiling scheme information for the layer.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public TileInfo? TileInfo { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Layers.ImageryLayer.html#imagerylayerfetchimage-method">GeoBlazor Docs</a>
    ///     Returns an image using the
    ///     <a target="_blank" href="https://developers.arcgis.com/rest/services-reference/export-image.htm">export REST operation</a> that displays
    ///     data from an <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-ImageryLayer.html">ImageryLayer</a>.
    ///     param width The width of the image in pixels.
    ///     param options The parameter options is an object with the following properties.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-mixins-ArcGISImageService.html#fetchImage">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="extent">
    ///     The extent of the image to export.
    /// </param>
    /// <param name="width">
    ///     The width of the image in pixels.
    /// </param>
    /// <param name="height">
    ///     The height of the image in pixels.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    [Obsolete("Deprecated since GeoBlazor 4.2.0. Use ImageryLayer.FetchPixels instead.")]
    public async Task<string?> FetchImage(Extent extent,
        int width,
        int height,
        CancellationToken cancellationToken = default)
    {
        // Deprecated but still reachable, and hand-written, so it does not get the generator's load step. A layer
        // declared outside a view has no JavaScript object until Load builds one, and this body then reads the
        // AbortManager that only Load creates (issue #1129).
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
        string? result = await JsComponentReference!.InvokeAsync<string?>(
            "fetchImage",
            CancellationTokenSource.Token,
            extent,
            width,
            height,
            new { signal = abortSignal });

        await AbortManager.DisposeAbortController(cancellationToken);

        return result;
    }
}