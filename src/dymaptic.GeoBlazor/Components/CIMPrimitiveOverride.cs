namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMPrimitiveOverride : IProtobufSerializable<CIMPrimitiveOverrideSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMPrimitiveOverride to its Protobuf serialization record.
    /// </summary>
    public CIMPrimitiveOverrideSerializationRecord ToProtobuf()
    {
        // Implement the logic to convert this CIMPrimitiveOverride instance to a CIMPrimitiveOverrideSerializationRecord
        return new CIMPrimitiveOverrideSerializationRecord
        {
            Id = Id.ToString(),
            Expression = Expression,
            PrimitiveName = PrimitiveName,
            PropertyName = PropertyName,
            ValueExpressionInfo = ValueExpressionInfo?.ToProtobuf(),
        };
    }
}