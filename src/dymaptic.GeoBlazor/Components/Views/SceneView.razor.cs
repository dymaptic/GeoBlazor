// ReSharper disable RedundantCast
namespace dymaptic.GeoBlazor.Components.Views;

public partial class SceneView
{
    /// <summary>
    ///     Navigates to V4 graphics sequences using the current graphics-list overload.
    /// </summary>
    /// <param name="graphics">The graphics to display.</param>
    [Obsolete("Use GoTo with an IReadOnlyList<Graphic> instead.")]
    public Task GoTo(IEnumerable<Graphic>? graphics)
    {
        return GoTo((IReadOnlyList<Graphic>?)graphics?.ToArray());
    }

    /// <inheritdoc />
    protected override Map? CreateImplicitDocument() => new Scene();

    /// <inheritdoc />
    protected override bool RendersNavigationToggleControl => true;

    /// <inheritdoc />
    protected override void MergeTypeSpecificViewProps(Map child)
    {
#pragma warning disable BL0005
        if (!IsExplicitlySet(nameof(Popup)) && child.IsExplicitlySet(nameof(Popup)))
        {
            Popup = child.Popup;
        }

        if (child is Scene scene)
        {
            if (!IsExplicitlySet(nameof(Constraints)) && scene.IsExplicitlySet(nameof(Constraints)))
            {
                Constraints = scene.Constraints;
            }

            if (!IsExplicitlySet(nameof(Tilt)) && scene.IsExplicitlySet(nameof(Scene.Tilt)))
            {
                Tilt = scene.Tilt;
            }

            if (!IsExplicitlySet(nameof(ZIndex)) && scene.IsExplicitlySet(nameof(Scene.ZIndex)))
            {
                ZIndex = scene.ZIndex;
            }
        }
#pragma warning restore BL0005
    }

    /// <inheritdoc />
    public override ViewType Type => ViewType.ThreeD;

    /// <inheritdoc />
    protected override PopupWidget? DeclaredPopupWidget => Popup;

    // LayerviewCreate is an element event that now lives on the child Scene; the view keeps an obsolete forwarder
    // that this hydration path still feeds until the merge routing replaces it.
#pragma warning disable CS0618
    /// <summary>
    ///     The generated <c>OnViewLayerviewCreate</c> <see cref="EventCallback{T}" />, fed by the shared
    ///     LayerView hydration handler in <see cref="View" />.
    /// </summary>
    protected override EventCallback<LayerViewCreateEvent> LayerviewCreateEventCallback => OnViewLayerviewCreate;

    /// <summary>
    ///     The generated <c>OnViewLayerviewCreateFunction</c> delegate, fed by the shared LayerView hydration
    ///     handler in <see cref="View" />.
    /// </summary>
    protected override Func<LayerViewCreateEvent, Task>? LayerviewCreateEventFunction =>
        OnViewLayerviewCreateFunction;
#pragma warning restore CS0618

    /// <summary>
    ///     The Z-Index (elevation) of the camera position over the view.
    /// </summary>
    [Parameter]
    public double? ZIndex { get; set; }

    /// <summary>
    ///     The tilt of the camera in degrees with respect to the surface as projected down from the camera position.
    /// </summary>
    [Parameter]
    public double? Tilt { get; set; }

    /// <inheritdoc />
    protected override void ApplyViewState(double? rotation, double? tilt)
    {
        Tilt = tilt;
        ZIndex = Center?.Z;
    }

    /// <inheritdoc />
    protected override void ApplyViewState(ViewExtentUpdate change)
    {
        Tilt = change.Tilt;
        ZIndex = change.Center?.Z;
    }

    /// <inheritdoc />
    protected override void ApplyExtraBuildArgs(IDictionary<string, object?> arguments)
    {
        // An extent report copies the live tilt and elevation onto these parameters, so a page that declared neither
        // must not send the reported values back as new declarations.
        arguments["tilt"] = IsExplicitlySet(nameof(Tilt)) ? Tilt : null;
        arguments["zIndex"] = IsExplicitlySet(nameof(ZIndex)) ? ZIndex : null;
    }

    /// <inheritdoc/>
    public override async Task SetCenter(Point? value)
    {
        if (value is null) return;

        if (!Equals(value.Latitude, Latitude) || !Equals(value.Longitude, Longitude))
        {
            ShouldUpdate = false;
            ExtentSetByCode = true;
            Latitude = value.Latitude;
            Longitude = value.Longitude;
            if (CoreJsModule is null)
                return;
            ViewExtentUpdate change = await CoreJsModule!.InvokeAsync<ViewExtentUpdate>("setCenter",
                CancellationTokenSource.Token, (object)value, Id);
            Extent = change.Extent;
            if (change.Zoom is not null) Zoom = change.Zoom.Value;
            if (change.Scale is not null) Scale = change.Scale.Value;
            ApplyViewState(change);
            ShouldUpdate = true;
        }
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Center property.
    /// </summary>
    public async Task<Point?> GetCenter()
    {
        if (CoreJsModule is null)
        {
            return Center;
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
            return Center;
        }

        Point? result = await JsComponentReference.InvokeJsMethod<Point?>(nameof(GetCenter),
            nameof(SceneView), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token);

        if (result is not null)
        {
            if (Center is not null && !result.IdAssigned)
            {
                result.Id = Center.Id;
            }

            result.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);

#pragma warning disable BL0005
            Center = result;
            Latitude = Center.Latitude;
            Longitude = Center.Longitude;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Center)] = Center;
        }

        return Center;
    }

    /// <summary>
    ///     Sets the Scale for the SceneView
    /// </summary>
    public async Task SetScale(double scale)
    {
        Scale = scale;
        if (CoreJsModule is not null)
        {
            ShouldUpdate = false;
            ExtentSetByCode = true;
            ViewExtentUpdate change = await CoreJsModule!.InvokeAsync<ViewExtentUpdate>("setScale", CancellationTokenSource.Token, Scale, Id);
            Extent = change.Extent;
            Latitude = change.Center?.Latitude;
            Longitude = change.Center?.Longitude;
            if (change.Zoom is not null) Zoom = change.Zoom.Value;
            ApplyViewState(change);
            ShouldUpdate = true;
        }
    }

    /// <summary>
    ///     Sets the <see cref="Extent" /> of the view.
    /// </summary>
    public async Task SetExtent(Extent extent)
    {
        if (ExtentChangedInJs)
        {
            // don't allow the user to update the extent in code after manipulating the map
            return;
        }

        if (!extent.Equals(Extent))
        {
            Extent = extent;
            if (CoreJsModule is null)
                return;
            ShouldUpdate = false;
            ExtentSetByCode = true;
            ViewExtentUpdate change = await CoreJsModule.InvokeAsync<ViewExtentUpdate>("setExtent",
                CancellationTokenSource.Token, (object)Extent, Id);
            Latitude = change.Center?.Latitude;
            Longitude = change.Center?.Longitude;
            if (change.Zoom is not null) Zoom = change.Zoom.Value;
            if (change.Scale is not null) Scale = change.Scale.Value;
            ApplyViewState(change);
            ShouldUpdate = true;
        }
    }

    /// <summary>
    ///     Sets the zoom level for the SceneView
    /// </summary>
    public async Task SetZoom(int zoom, CancellationToken cancellationToken = default)
    {
        Zoom = zoom;

        if (CoreJsModule is not null && MapRendered)
        {
            ShouldUpdate = false;
            ExtentSetByCode = true;

            using CancellationTokenSource linked = LinkCancellation(cancellationToken);

            ViewExtentUpdate change =
                await CoreJsModule.InvokeAsync<ViewExtentUpdate>("setZoom", linked.Token, Zoom, Id);
            Extent = change.Extent;
            Latitude = change.Center?.Latitude;
            Longitude = change.Center?.Longitude;
            if (change.Scale is not null) Scale = change.Scale.Value;
            ApplyViewState(change);
            ShouldUpdate = true;
        }
    }
}
