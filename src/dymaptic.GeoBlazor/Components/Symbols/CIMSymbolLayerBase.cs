namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class CIMSymbolLayerBase
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Populates the shared <see cref="CIMSymbolLayerBase"/> properties onto a
    ///     <see cref="CIMSymbolLayerBaseSerializationRecord"/>.
    ///     <para>
    ///         <c>Effects</c> is intentionally NOT set here: concrete symbol layers shadow it with a
    ///         different interface type (<c>ICIMGeometricEffect</c> vs. the base <c>ICIMGeometricEffectType</c>),
    ///         so each leaf sets Effects itself against its own declared property.
    ///     </para>
    /// </summary>
    protected void PopulateSymbolLayerBase(CIMSymbolLayerBaseSerializationRecord record)
    {
        record.ColorLocked = ColorLocked;
        record.Enable = Enable;
        record.Name = Name;
        record.Overprint = Overprint;
        record.PrimitiveName = PrimitiveName;
    }
}