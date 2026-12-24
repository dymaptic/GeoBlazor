// ReSharper disable RedundantCast

namespace dymaptic.GeoBlazor.Components.Views;

public abstract partial class View
{
    /// <summary>
    ///     Allows the user to prevent the ApiKey from being used in the authentication process.
    ///     Prevents ArcGIS bug throwing "invalid token" for public layers that do not require an API key.
    /// </summary>
    [Parameter]
    public bool ExcludeApiKey { get; set; }

    /// <summary>
    ///     The collection of <see cref="Widget" />s in the view.
    /// </summary>
    public IReadOnlyCollection<Widget> Widgets => RootWidgets;

    /// <inheritdoc />
    protected override bool IsRenderRoot => true;

    /// <inheritdoc />
    protected override bool ExcludeApiKeyFromAuthentication => ExcludeApiKey;

    /// <inheritdoc />
    protected override View? ViewReference => this;

    /// <inheritdoc />
    protected override ArcGISTheme? ThemeMode
    {
        get => Theme;
        set => Theme = value;
    }

    /// <inheritdoc />
    protected override IEnumerable<Graphic>? DeclaredGraphics => Graphics;

    /// <summary>
    ///     Sets the center <see cref="Point" /> of the current view.
    /// </summary>
    public abstract Task SetCenter(Point? value);

    /// <summary>
    ///     Sets the <see cref="SpatialReference" /> of the view.
    /// </summary>
    public Task SetSpatialReference(SpatialReference? spatialReference) =>
        SetSpatialReference(spatialReference, CancellationToken.None);

    /// <summary>
    ///     Sets the <see cref="SpatialReference" /> of the view.
    /// </summary>
    /// <param name="spatialReference">
    ///     The new spatial reference, or null to clear it.
    /// </param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task SetSpatialReference(SpatialReference? spatialReference, CancellationToken cancellationToken)
    {
        // IView2D declares this nullable (ArcGIS `spatialReference` is nullable), so the inherited member
        // must accept null to satisfy MapView's IView2D implementation.
        if (spatialReference?.Equals(SpatialReference) != true)
        {
            SpatialReference = spatialReference;

            if (CoreJsModule is null) return;

            using CancellationTokenSource linked = LinkCancellation(cancellationToken);

            await CoreJsModule.InvokeVoidAsync("setSpatialReference",
                linked.Token, (object?)SpatialReference, ViewId);
        }

        ModifiedParameters[nameof(SpatialReference)] = spatialReference;
    }

    /// <summary>
    ///     Returns the current <see cref="SpatialReference" /> of the view.
    /// </summary>
    public Task<SpatialReference?> GetSpatialReference() => GetSpatialReference(CancellationToken.None);

    /// <summary>
    ///     Returns the current <see cref="SpatialReference" /> of the view.
    /// </summary>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task<SpatialReference?> GetSpatialReference(CancellationToken cancellationToken)
    {
        if (CoreJsModule is not null)
        {
            using CancellationTokenSource linked = LinkCancellation(cancellationToken);

            SpatialReference? spatialReference = await CoreJsModule.InvokeAsync<SpatialReference?>("getSpatialReference",
                linked.Token, ViewId);
            if (spatialReference is not null)
            {
                SpatialReference = spatialReference;
            }
        }

        return SpatialReference;
    }

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Views.View.html#viewwhenlayerview-method">GeoBlazor Docs</a>
    ///     Gets the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-layers-LayerView.html">LayerView</a> created
    ///     on the view for the given layer.
    /// </summary>
    /// <param name="layer">
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-views-View.html#whenLayerView">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task<LayerView?> WhenLayerView(Layer layer)
    {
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

        return await JsComponentReference.InvokeJsMethod<LayerView?>(nameof(WhenLayerView), nameof(View),
            View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token,
            layer);
    }
}
