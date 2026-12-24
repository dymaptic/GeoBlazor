namespace dymaptic.GeoBlazor.Components.Widgets;

public partial class ExpandWidget
{
    /// <inheritdoc />
    public override WidgetType Type => WidgetType.Expand;

    /// <summary>
    ///     Internal mark for GeoBlazor rendering
    /// </summary>
    protected override bool Hidden => true;

    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Widget { ArcGISComponent: true } widget when OwningRoot is not null:
                // Register with the View so JS builds the widget; placement stays with the slotted
                // ChildContent, since addWidget skips view.ui/container work for arcGISComponents.
                await OwningRoot.AddWidget(widget);

                break;
            case Widget:
                // In v5 the Expand widget is the "arcgis-expand" web component and its content
                // (both child Widgets such as Legend/LayerList and raw HTML) is rendered as
                // slotted ChildContent inside the <arcgis-expand> element (see ExpandWidget.razor).
                // The web component composes that slotted content in DOM order, which is what the
                // mixed HTML + widget ordering tests rely on. We therefore only need to accept the
                // child Widget here so that its registration succeeds; no imperative content wiring
                // is performed (that would collapse the content to a single widget and break both
                // the HTML ChildContent path and the ordering guarantees).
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
            case Widget { ArcGISComponent: true } widget when OwningRoot is not null:
                // Mirror of RegisterChildComponent, so a stale entry is not re-fed to buildView.
                await OwningRoot.RemoveWidget(widget);

                break;
            case Widget:
                // Slotted ChildContent is torn down by Blazor's render tree; nothing to undo here.
                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }
}