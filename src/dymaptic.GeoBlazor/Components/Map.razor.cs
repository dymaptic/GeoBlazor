namespace dymaptic.GeoBlazor.Components;

public partial class Map
{
    /// <summary>
    ///     Sets the basemap by way of the arcgis basemap name (e.g., arcgis-topographic).
    /// </summary>
    /// <remarks>
    ///     Either <see cref="ArcGISDefaultBasemap" /> or <see cref="Basemap" /> should be set, but not both.
    /// </remarks>
    [Parameter]
    [Obsolete("Define a Basemap with a BasemapStyle component instead.")]
    public string? ArcGISDefaultBasemap { get; set; }


    /// <summary>
    ///     The id under which JavaScript registers this map's element and view when it renders them. It is separate
    ///     from <see cref="MapComponent.Id" />, which keeps naming the map object.
    /// </summary>
    [JsonIgnore]
    public override Guid ViewId => _isTopLevel ? _viewId : base.ViewId;

    /// <summary>
    ///     The widgets of a top-level map, which JavaScript adds to the view it builds. Null on a map nested in a
    ///     view, whose host sends its own widgets.
    /// </summary>
    [JsonPropertyName("rootWidgets")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public IReadOnlyCollection<Widget>? RootWidgetList => _isTopLevel ? RootWidgets : null;

    /// <inheritdoc />
    protected override bool IsRenderRoot => _isTopLevel;

    /// <inheritdoc />
    protected override PopupWidget? DeclaredPopupWidget => Popup;

    /// <inheritdoc />
    protected override IEnumerable<Graphic>? DeclaredGraphics => Graphics;

    /// <inheritdoc />
    protected override EventCallback<LayerViewCreateEvent> LayerviewCreateEventCallback => OnViewLayerviewCreate;

    /// <inheritdoc />
    protected override Func<LayerViewCreateEvent, Task>? LayerviewCreateEventFunction =>
        OnViewLayerviewCreateFunction;

    /// <summary>
    ///     Sets the Zoom level of the view.
    /// </summary>
    public async Task SetZoom(double? value)
    {
        await ActiveRoot.SetZoomInView(value);
    }

    /// <summary>
    ///     Sets the scale of the view.
    /// </summary>
    public async Task SetScale(double? value)
    {
        await ActiveRoot.SetScaleInView(value);
    }

    /// <summary>
    ///     Sets the rotation of the view.
    /// </summary>
    public async Task SetRotation(double? value)
    {
        await ActiveRoot.SetRotationInView(value);
    }

    /// <summary>
    ///     Sets the center <see cref="Point" /> of the view.
    /// </summary>
    public async Task SetCenter(Point? value)
    {
        if (value is null) return;

        await ActiveRoot.SetCenterInView(value);
    }

    /// <summary>
    ///     Sets the <see cref="Extent" /> of the view.
    /// </summary>
    public async Task SetExtent(Extent? value)
    {
        if (value is null) return;

        await ActiveRoot.SetExtentInView(value);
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
        arguments["rotation"] = Rotation;
    }

    /// <inheritdoc />
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        // ParameterView can only be read synchronously (before the first await), so capture up front.
        bool hasCenter = parameters.TryGetValue(nameof(Center), out Point? centerPoint);
        bool hasLatitude = parameters.TryGetValue(nameof(Latitude), out double? lat);
        bool hasLongitude = parameters.TryGetValue(nameof(Longitude), out double? lon);

        await base.SetParametersAsync(parameters);

        ReconcileCenterParameters(hasCenter, centerPoint, hasLatitude, lat, hasLongitude, lon);
    }

    /// <inheritdoc />
    protected override void OnInitialized()
    {
        // Cascading parameters are set before this runs, so AncestorRoot already says whether a view or another
        // map renders the element. This has to be decided before the base class reads IsRenderRoot to load its
        // configuration.
        _isTopLevel = AncestorRoot is null;

        base.OnInitialized();

        if (_isTopLevel)
        {
            Map = this;
            ((MapComponent)this).ViewId = _viewId;
        }
    }

    /// <inheritdoc />
    public override async ValueTask DisposeAsync()
    {
        // before the await below, so a render of this top-level map that resumes meanwhile stops
        DisposalStarted = true;

        if (_isTopLevel && CoreJsModule is not null)
        {
            try
            {
                // the element and view are registered under ViewId, apart from the map object under Id
                await CoreJsModule.InvokeVoidAsync("disposeMapComponent", _viewId, _viewId);
            }
            catch (Exception ex) when (ex is JSDisconnectedException or JSException or TaskCanceledException)
            {
                // the page is already gone, or the instance was destroyed
            }
        }

        await base.DisposeAsync();
    }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Layer layer:
                await ActiveRoot.AddLayer(layer);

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
            case Layer layer:
                await ActiveRoot.RemoveLayer(layer);

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override void ValidateRequiredChildren()
    {
        // A top-level Map is its own render root: OnInitialized sets Map = this and IsRenderRoot reports true.
        // MapRenderRoot.ValidateRequiredChildren already ran the base validation before calling back into this
        // override, so calling base here would re-enter MapRenderRoot's override, reach this method again through
        // its Map.ValidateRequiredChildren call, and recurse until the stack overflows.
        if (!ReferenceEquals(Map, this))
        {
            base.ValidateRequiredChildren();
        }

        if (Layers is not null)
        {
            foreach (Layer layer in Layers)
            {
                layer.ValidateRequiredChildren();
            }
        }
    }

    private readonly Guid _viewId = Guid.NewGuid();
    private bool _isTopLevel;
}
