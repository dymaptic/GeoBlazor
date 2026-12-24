// ReSharper disable RedundantCast

namespace dymaptic.GeoBlazor.Components.Views;

public partial class MapView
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
    public override ViewType Type => ViewType.TwoD;

    /// <inheritdoc />
    protected override PopupWidget? DeclaredPopupWidget => Popup;

    /// <inheritdoc />
    protected override Map? CreateImplicitDocument() => new Map();

    /// <inheritdoc />
    protected override void MergeTypeSpecificViewProps(Map child)
    {
#pragma warning disable BL0005
        if (!IsExplicitlySet(nameof(Constraints)) && child.IsExplicitlySet(nameof(Constraints)))
        {
            Constraints = child.Constraints;
        }

        if (!IsExplicitlySet(nameof(Popup)) && child.IsExplicitlySet(nameof(Popup)))
        {
            Popup = child.Popup;
        }
#pragma warning restore BL0005
    }

    // LayerviewCreate is an element event that now lives on the child Map; the view keeps an obsolete forwarder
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
    ///     Sets the rotation of the current view.
    /// </summary>
    public Task SetRotation(double? value) => SetRotation(value, CancellationToken.None);

    /// <inheritdoc cref="SetRotation(double?)" />
    /// <param name="value">The new rotation.</param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token. Not observed when the view has
    ///     not rendered yet, because the value is then recorded for the build instead.
    /// </param>
    public async Task SetRotation(double? value, CancellationToken cancellationToken)
    {
        await SetRotationInView(value, cancellationToken);
    }

    /// <summary>
    ///     Returns the rotation of the current view.
    /// </summary>
    public Task<double?> GetRotation() => GetRotation(CancellationToken.None);

    /// <summary>
    ///     Returns the rotation of the current view.
    /// </summary>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task<double?> GetRotation(CancellationToken cancellationToken)
    {
        if (CoreJsModule is not null)
        {
            using CancellationTokenSource linked = LinkCancellation(cancellationToken);

            Rotation = await CoreJsModule.InvokeAsync<double>("getRotation", linked.Token, Id);

            return Rotation;
        }

        return Rotation;
    }


    /// <summary>
    ///     Sets the center point of the View
    /// </summary>
    public override Task SetCenter(Point? value) => SetCenter(value, CancellationToken.None);

    /// <inheritdoc cref="SetCenter(Point?)" />
    /// <param name="value">The new center.</param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token. Not observed when the view has
    ///     not rendered yet, because the value is then recorded for the build instead.
    /// </param>
    public async Task SetCenter(Point? value, CancellationToken cancellationToken)
    {
        if (value is null) return;

        await SetCenterInView(value, cancellationToken);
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
    ///     Set the Zoom level of the View
    /// </summary>
    public Task SetZoom(double? value) => SetZoom(value, CancellationToken.None);

    /// <inheritdoc cref="SetZoom(double?)" />
    /// <param name="value">The new zoom level.</param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token. Not observed when the view has
    ///     not rendered yet, because the value is then recorded for the build instead.
    /// </param>
    public async Task SetZoom(double? value, CancellationToken cancellationToken)
    {
        // Zoom is inherited from IView2D, so no SetZoomGenerated helper is emitted. The value is
        // recorded by the shared setter, so it is applied when the view builds.
        await SetZoomInView(value, cancellationToken);
    }

    /// <summary>
    ///     Sets the scale of the current view.
    /// </summary>
    public Task SetScale(double? value) => SetScale(value, CancellationToken.None);

    /// <inheritdoc cref="SetScale(double?)" />
    /// <param name="value">The new scale.</param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token. Not observed when the view has
    ///     not rendered yet, because the value is then recorded for the build instead.
    /// </param>
    public async Task SetScale(double? value, CancellationToken cancellationToken)
    {
        await SetScaleInView(value, cancellationToken);
    }

    /// <summary>
    ///     Sets the <see cref="Extent" /> of the view.
    /// </summary>
    public Task SetExtent(Extent? value) => SetExtent(value, CancellationToken.None);

    /// <inheritdoc cref="SetExtent(Extent?)" />
    /// <param name="value">The new extent.</param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token. Not observed when the view has
    ///     not rendered yet, because the value is then recorded for the build instead.
    /// </param>
    public async Task SetExtent(Extent? value, CancellationToken cancellationToken)
    {
        if (value is null) return;

        await SetExtentInView(value, cancellationToken);
    }

    /// <inheritdoc />
    protected override void ApplyViewState(double? rotation, double? tilt)
    {
        Rotation = rotation ?? Rotation;
    }

    /// <inheritdoc />
    protected override void ApplyViewState(ViewExtentUpdate change)
    {
        Rotation = change.Rotation ?? Rotation;
    }

    /// <inheritdoc />
    protected override void ApplyExtraBuildArgs(IDictionary<string, object?> arguments)
    {
        // An extent report copies the live rotation onto this parameter, so a page that never declared a rotation
        // must not send the reported one back as a new declaration.
        arguments["rotation"] = IsExplicitlySet(nameof(Rotation)) ? Rotation : null;
    }

    /// <inheritdoc />
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        // ParameterView can only be read synchronously (before the first await), so capture up front.
        bool hasCenter = parameters.TryGetValue(nameof(Center), out Point? centerPoint);
        bool hasLatitude = parameters.TryGetValue(nameof(Latitude), out double? lat);
        bool hasLongitude = parameters.TryGetValue(nameof(Longitude), out double? lon);
        double? latitudeBefore = Latitude;
        double? longitudeBefore = Longitude;

        await base.SetParametersAsync(parameters);

        ReconcileCenterParameters(hasCenter, centerPoint, hasLatitude, lat, hasLongitude, lon);

        // `base` runs `OnParametersSetAsync`, which sends the declared values to JavaScript, and it does that before a
        // `Center` point has been turned into a latitude and longitude. A render that changed `Center` would therefore
        // send the previous pair, which is no change, and the new center would wait for a render that never comes. The
        // pair is sent again here, and only when the reconciliation actually moved it.
        if (Latitude != latitudeBefore || Longitude != longitudeBefore)
        {
            await UpdateView();
        }
    }

    /// <summary>
    ///     Returns <see cref="ViewHitTestResult" />s from each layer that intersects the specified screen coordinates. The results are organized as an array of objects containing different result types.
    /// </summary>
    /// <param name="clickEvent">
    ///     The click event to test for hits.
    /// </param>
    /// <param name="options">
    ///     Options to specify what is included in or excluded from the hitTest.
    /// </param>
    // Return type retargeted from HitTestResult to ViewHitTestResult: the generated HitTest overloads this
    // delegates to return ViewHitTestResult in 5.x, so the convenience overloads must match.
    [CodeGenerationIgnore]
    public async Task<ViewHitTestResult?> HitTest(ClickEvent clickEvent, HitTestOptions? options = null)
    {
        return await HitTest(new ScreenPoint(clickEvent.X, clickEvent.Y), options);
    }

    /// <summary>
    ///     Returns <see cref="ViewHitTestResult" />s from each layer that intersects the specified screen coordinates. The results are organized as an array of objects containing different result types.
    /// </summary>
    /// <param name="pointerEvent">
    ///     The pointer event to test for hits.
    /// </param>
    /// <param name="options">
    ///     Options to specify what is included in or excluded from the hitTest.
    /// </param>
    [CodeGenerationIgnore]
    public async Task<ViewHitTestResult?> HitTest(PointerEvent pointerEvent, HitTestOptions? options = null)
    {
        return await HitTest(new ScreenPoint(pointerEvent.X, pointerEvent.Y), options);
    }

    /// <summary>
    ///     Returns <see cref="ViewHitTestResult" />s from each layer that intersects the specified screen coordinates. The results are organized as an array of objects containing different result types.
    /// </summary>
    /// <param name="mapPoint">
    ///     The map point, in the same projection as the map, to check for hits.
    /// </param>
    /// <param name="options">
    ///     Options to specify what is included in or excluded from the hitTest.
    /// </param>
    [CodeGenerationIgnore]
    public async Task<ViewHitTestResult?> HitTest(Point mapPoint, HitTestOptions? options = null)
    {
        ScreenPoint? screenPoint = await ToScreen(mapPoint);

        if (screenPoint is null)
        {
            return null;
        }

        return await HitTest(screenPoint, options);
    }
}
