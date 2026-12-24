namespace dymaptic.GeoBlazor.Events;

public partial record CursorUpdateEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.CursorUpdate;
}