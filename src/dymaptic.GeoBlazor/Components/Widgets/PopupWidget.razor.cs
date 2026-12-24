namespace dymaptic.GeoBlazor.Components.Widgets;

public partial class PopupWidget
{
    /// <inheritdoc />
    public override WidgetType Type => WidgetType.Popup;

    /// <summary>
    ///     The map element adopts a declared PopupWidget through its `popup` slot, which is what makes this
    ///     component the view's popup instead of a corner overlay. Every other widget is positioned into a UI
    ///     corner, so an unpositioned popup is the one case that names a slot of its own.
    /// </summary>
    protected override string? GetPositionSlot() => base.GetPositionSlot() ?? "popup";
}