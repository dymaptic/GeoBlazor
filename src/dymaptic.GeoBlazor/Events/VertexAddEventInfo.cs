namespace dymaptic.GeoBlazor.Events;

public partial record VertexAddEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.VertexAdd;
}