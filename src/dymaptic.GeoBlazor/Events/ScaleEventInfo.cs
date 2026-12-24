namespace dymaptic.GeoBlazor.Events;

public partial record ScaleEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.Scale;
}