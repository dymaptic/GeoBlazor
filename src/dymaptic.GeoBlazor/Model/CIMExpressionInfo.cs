namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record CIMExpressionInfo : IProtobufSerializable<CIMExpressionInfoSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMExpressionInfo to its Protobuf serialization record.
    /// </summary>
    public CIMExpressionInfoSerializationRecord ToProtobuf()
    {
        return new CIMExpressionInfoSerializationRecord()
        {
            Expression = Expression,
            Name = Name,
            ReturnType = ReturnType?.ToWireValue(),
            Title = Title
        };
    }
}