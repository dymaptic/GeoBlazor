namespace dymaptic.GeoBlazor.Components.Widgets;

public partial class ListItemPanelWidget
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override WidgetType Type => WidgetType.ListItemPanel;

    /// <summary>
    ///     Convenience method to display a LegendWidget as the content of the panel.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public bool? ShowLegendContent { get; set; }

}