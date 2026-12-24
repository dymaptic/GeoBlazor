namespace dymaptic.GeoBlazor.Events;

public partial record VertexRemoveEventInfo
{
    /// <inheritdoc/>
    public override ToolEventInfoType Type => ToolEventInfoType.VertexRemove;
}