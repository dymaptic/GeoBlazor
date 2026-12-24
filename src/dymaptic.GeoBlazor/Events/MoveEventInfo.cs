namespace dymaptic.GeoBlazor.Events;

public partial record MoveEventInfo : ToolEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.Move;
}