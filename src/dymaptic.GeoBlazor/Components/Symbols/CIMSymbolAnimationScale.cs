namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolAnimationScale : IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSymbolAnimationScale to its Protobuf serialization record.
    /// </summary>
    public CIMSymbolAnimationBaseSerializationRecord ToProtobuf()
    {
        return new CIMSymbolAnimationBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMSymbolAnimationBaseType.CIMSymbolAnimationScale,
            AnimatedSymbolProperties = AnimatedSymbolProperties?.ToProtobuf(),
            ScaleFactor = ScaleFactor
        };
    }
}