namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolAnimationTransparency : IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSymbolAnimationTransparency to its Protobuf serialization record.
    /// </summary>
    public CIMSymbolAnimationBaseSerializationRecord ToProtobuf()
    {
        return new CIMSymbolAnimationBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMSymbolAnimationBaseType.CIMSymbolAnimationTransparency,
            AnimatedSymbolProperties = AnimatedSymbolProperties?.ToProtobuf(),
            ToTransparency = ToTransparency
        };
    }
}