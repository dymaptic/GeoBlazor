namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class FieldsContent
{


    /// <inheritdoc/>
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            FieldInfos = FieldInfos?.Select(i => i.ToProtobuf()).ToArray(),
            Description = Description,
            Title = Title
        };
    }
}