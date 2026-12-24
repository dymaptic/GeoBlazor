namespace dymaptic.GeoBlazor.Components;

public partial class CIMStroke
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Populates the shared <see cref="CIMStroke"/> properties (plus the base symbol layer properties)
    ///     onto a <see cref="CIMSymbolLayerBaseSerializationRecord"/>. Leaf-specific properties (including
    ///     the shadowed <c>Effects</c>) are set by each concrete stroke.
    /// </summary>
    protected void PopulateStroke(CIMSymbolLayerBaseSerializationRecord record)
    {
        PopulateSymbolLayerBase(record);
        record.CapStyle = CapStyle?.ToString();
        record.CloseCaps3D = CloseCaps3D;
        record.JoinStyle = JoinStyle?.ToString();
        record.LineStyle3D = LineStyle3D?.ToString();
        record.MiterLimit = MiterLimit;
        record.Width = Width;
    }
}