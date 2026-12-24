namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class SimpleLineSymbol
{
    /// <inheritdoc />
    public override SymbolType Type => SymbolType.SimpleLine;


    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), Color?.ToProtobuf())
        {
            Width = Width?.Points,
            Style = Style?.ToWireValue()
        };
    }
}