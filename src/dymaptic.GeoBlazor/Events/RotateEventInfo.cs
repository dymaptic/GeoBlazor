namespace dymaptic.GeoBlazor.Events;

public partial record RotateEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.Rotate;
}