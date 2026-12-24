namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class AttachmentsContent
{


    /// <inheritdoc/>
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            Description = Description,
            DisplayType = DisplayType?.ToWireValue(),
            Title = Title
        };
    }
}