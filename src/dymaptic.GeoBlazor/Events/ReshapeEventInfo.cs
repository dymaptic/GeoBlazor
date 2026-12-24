namespace dymaptic.GeoBlazor.Events;

public partial record ReshapeEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.Reshape;
}