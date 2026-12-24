namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class CIMSymbol
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), Color?.ToProtobuf())
        {
            Data = Data?.ToProtobuf()
        };
    }
}