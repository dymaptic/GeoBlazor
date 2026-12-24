namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolAnimationSize : IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSymbolAnimationSize to its Protobuf serialization record.
    /// </summary>
    public CIMSymbolAnimationBaseSerializationRecord ToProtobuf()
    {
        return new CIMSymbolAnimationBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMSymbolAnimationBaseType.CIMSymbolAnimationSize,
            AnimatedSymbolProperties = AnimatedSymbolProperties?.ToProtobuf(),
            ToSize = ToSize
        };
    }
}