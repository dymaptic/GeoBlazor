namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolAnimationRotation : IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSymbolAnimationRotation to its Protobuf serialization record.
    /// </summary>
    public CIMSymbolAnimationBaseSerializationRecord ToProtobuf()
    {
        return new CIMSymbolAnimationBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMSymbolAnimationBaseType.CIMSymbolAnimationRotation,
            AnimatedSymbolProperties = AnimatedSymbolProperties?.ToProtobuf(),
            RotateClockwise = RotateClockwise,
            ToRotation = ToRotation
        };
    }
}