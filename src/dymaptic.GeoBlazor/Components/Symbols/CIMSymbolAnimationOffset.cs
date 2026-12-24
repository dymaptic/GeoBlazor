namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolAnimationOffset : IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSymbolAnimationOffset to its Protobuf serialization record.
    /// </summary>
    public CIMSymbolAnimationBaseSerializationRecord ToProtobuf()
    {
        return new CIMSymbolAnimationBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMSymbolAnimationBaseType.CIMSymbolAnimationOffset,
            AnimatedSymbolProperties = AnimatedSymbolProperties?.ToProtobuf(),
            OffsetX = OffsetX,
            OffsetY = OffsetY
        };
    }
}