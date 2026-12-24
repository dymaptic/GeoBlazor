namespace dymaptic.GeoBlazor.Components.Symbols;

[JsonConverter(typeof(SymbolJsonConverter))]
[ProtobufSerializable]
public abstract partial class Symbol : IProtobufSerializable<SymbolSerializationRecord>
{


    /// <inheritdoc />
    public abstract SymbolSerializationRecord ToProtobuf();
}