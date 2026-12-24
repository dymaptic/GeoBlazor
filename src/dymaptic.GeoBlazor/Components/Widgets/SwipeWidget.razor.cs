namespace dymaptic.GeoBlazor.Components.Widgets;

public partial class SwipeWidget
{
    /// <inheritdoc />
    public override WidgetType Type => WidgetType.Swipe;

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.widgets.swipewidget#swipewidget.leadinglayers-property">GeoBlazor Docs</a>
    ///     A collection of <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-Layer.html">Layer</a>s that will show on the left or top side of the Swipe widget.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Swipe.html#leadingLayers">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [RequiredProperty]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(NonNullablePropertyCollectionConverter<Layer>))]
    [CodeGenerationIgnore]
    public IReadOnlyList<Layer> LeadingLayers { get; set; } = null!;

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.widgets.swipewidget#swipewidget.trailinglayers-property">GeoBlazor Docs</a>
    ///     A collection of <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-Layer.html">Layer</a>s that will show on the right or bottom side of the Swipe widget.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Swipe.html#trailingLayers">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [RequiredProperty]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonConverter(typeof(NonNullablePropertyCollectionConverter<Layer>))]
    [CodeGenerationIgnore]
    public IReadOnlyList<Layer> TrailingLayers { get; set; } = null!;

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.widgets.swipewidget#swipewidget.swipeposition-property">GeoBlazor Docs</a>
    ///     The position of the swipe handle, as a percentage of the view. This determines how much of the view the
    ///     <see cref="LeadingLayers" /> take up.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-swipe/#position">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <remarks>
    ///     Named <c>SwipePosition</c>, as in V4, because <see cref="Widget.Position" /> already places the widget
    ///     itself. ArcGIS deprecated the element's <c>swipePosition</c> in favor of <c>position</c>, which is the
    ///     property this writes. Dragging the handle afterwards changes the element but not this value; call
    ///     <see cref="GetSwipePosition" /> to read the position the user left the handle at.
    /// </remarks>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public double? SwipePosition { get; set; }

    /// <summary>
    ///     Asynchronously retrieve the current value of the SwipePosition property.
    /// </summary>
    public async Task<double?> GetSwipePosition()
    {
        if (CoreJsModule is null)
        {
            return SwipePosition;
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
            return SwipePosition;
        }

        // get the property value
        double? result = await JsComponentReference.InvokeJsMethod<double?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(SwipeWidget), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "position");
        if (result is not null)
        {
#pragma warning disable BL0005
            SwipePosition = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(SwipePosition)] = SwipePosition;
        }

        return SwipePosition;
    }

    /// <summary>
    ///    Asynchronously set the value of the SwipePosition property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetSwipePosition(double? value)
    {
#pragma warning disable BL0005
        SwipePosition = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(SwipePosition)] = value;

        if (CoreJsModule is null)
        {
            return;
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
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "position", value);
    }
}