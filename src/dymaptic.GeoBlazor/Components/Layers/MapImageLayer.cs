namespace dymaptic.GeoBlazor.Components.Layers;

public partial class MapImageLayer
{
    /// <inheritdoc />
    public override LayerType Type => LayerType.MapImage;

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Sublayer sublayer:
                Sublayers ??= [];
                Sublayers = [.. Sublayers, sublayer];

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Sublayer sublayer:
                Sublayers = Sublayers?.Except([sublayer]).ToList();

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    internal override async Task UpdateFromJavaScript(Layer renderedLayer)
    {
        await base.UpdateFromJavaScript(renderedLayer);
        var renderedMapLayer = (MapImageLayer)renderedLayer;

        Sublayers ??= [];

        // create or update each sublayer individually
        if (renderedMapLayer.Sublayers is not null)
        {
            foreach (Sublayer renderedSubLayer in renderedMapLayer.Sublayers)
            {
                Sublayer? matchingLayer = Sublayers.FirstOrDefault(l => l.Id == renderedSubLayer.Id);

                if (matchingLayer is not null)
                {
                    matchingLayer.UpdateGeoBlazorReferences(CoreJsModule!, View, this, this);
                    matchingLayer.View = View;
                    matchingLayer.Layer = this;
                    await matchingLayer.UpdateFromJavaScript(renderedSubLayer);
                }
                else
                {
                    await RegisterNewSublayer(renderedSubLayer);
                }
            }
        }

        AllSublayers = Sublayers.Concat(Sublayers.SelectMany(s => s.GetAllSublayers() ?? [])).ToList();
    }

    private async Task RegisterNewSublayer(Sublayer sublayer)
    {
        sublayer.Parent = this;
        sublayer.View = View;
        sublayer.Layer = this;
        Sublayers ??= [];
        Sublayers = [.. Sublayers, sublayer];

        if (sublayer.Sublayers is null)
        {
            return;
        }

        foreach (Sublayer subsub in sublayer.Sublayers)
        {
            await RegisterNewSublayer(subsub);
        }
    }

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Layers.MapImageLayer.html#mapimagelayerfetchimage-method">GeoBlazor Docs</a>
    ///     This method fetches the image for the specified extent and size.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/MapImageLayer/#fetchImage">ArcGIS Maps SDK for JavaScript</a>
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
    ///     - options.rotation: The rotation in degrees of the exported image. Available since ArcGIS Server 10.3.
    ///     - options.pixelRatio: The ratio of the resolution in physical pixels of the image to the resolution it will be displayed at.
    ///     - options.timeExtent: The time instant or time extent of content to render.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation. It cancels the pending .NET call and the
    ///     layer's load; it does not abort an export request already in flight, because the hand-written
    ///     JavaScript wrapper for this method forwards no abort signal. See `FetchImageHtmlAsString` for the
    ///     sibling that does abort the request.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    [CodeGenerationIgnore]
    public async Task<ElementReference?> FetchImage(Extent extent,
        int width,
        int height,
        FetchImageOptions? options = null,
        CancellationToken cancellationToken = default)
    {
        // Hand-written override, so it does not get the generator's load step. A layer declared outside a view has no
        // JavaScript object until Load builds one, and the old order returned null before reaching it (issue #1129).
        await Load(cancellationToken);

        if (CoreJsModule is null)
        {
            return null;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", cancellationToken, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return null;
        }

        ElementReference? result = await JsComponentReference.InvokeJsMethod<ElementReference?>(
            nameof(FetchImage),
            nameof(MapImageLayer), View?.QueryResultsMaxSizeLimit,
            cancellationToken,
            extent,
            width,
            height,
            options);

        return result;
    }

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Layers.MapImageLayer.html#mapimagelayerfetchimage-method">GeoBlazor Docs</a>
    ///     This method fetches the image for the specified extent and size and returns it as an HTML string.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/MapImageLayer/#fetchImage">ArcGIS Maps SDK for JavaScript</a>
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
    ///     - options.rotation: The rotation in degrees of the exported image. Available since ArcGIS Server 10.3.
    ///     - options.pixelRatio: The ratio of the resolution in physical pixels of the image to the resolution it will be displayed at.
    ///     - options.timeExtent: The time instant or time extent of content to render.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    public async Task<string?> FetchImageHtmlAsString(Extent extent,
        int width,
        int height,
        FetchImageOptions options,
        CancellationToken cancellationToken = default)
    {
        // Same load-first rule as FetchImage: this body reads AbortManager, which only Load creates.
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