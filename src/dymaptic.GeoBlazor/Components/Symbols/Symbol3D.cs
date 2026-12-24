namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class Symbol3D
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), Color?.ToProtobuf());
    }
}