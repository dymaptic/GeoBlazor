namespace dymaptic.GeoBlazor.Components.Widgets;

public partial class MeasurementWidget
{
    /// <inheritdoc />
    public override WidgetType Type => WidgetType.Measurement;

    /// <inheritdoc />
    protected internal override bool GeoBlazorWidget => true;

    /// <summary>
    ///     Reference to the rendered web component element for JavaScript interop.
    /// </summary>
    [JsonIgnore]
    protected ElementReference? ElementReference { get; set; }

    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Widget:
                // MeasurementWidget is a pure Blazor redirector: it renders the specific measurement
                // child widget (Distance/Area 2D) as slotted content. Accept the child so registration
                // succeeds; the child Widget registers itself with the View via its own lifecycle.
                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Widget:
                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }
}