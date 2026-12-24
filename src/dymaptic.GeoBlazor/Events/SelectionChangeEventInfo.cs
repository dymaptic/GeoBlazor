namespace dymaptic.GeoBlazor.Events;

public partial record SelectionChangeEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.SelectionChange;
}