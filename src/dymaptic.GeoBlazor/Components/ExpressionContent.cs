namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ExpressionContent : IProtobufSerializable<ContentSerializationRecord>
{


    /// <inheritdoc/>
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            ExpressionInfo = ExpressionInfo?.ToProtobuf()
        };
    }
}