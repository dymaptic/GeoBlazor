namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record ElementExpressionInfo : IProtobufSerializable<ElementExpressionInfoSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public ElementExpressionInfoSerializationRecord ToProtobuf()
    {
        return new ElementExpressionInfoSerializationRecord(Expression, Title);
    }
}