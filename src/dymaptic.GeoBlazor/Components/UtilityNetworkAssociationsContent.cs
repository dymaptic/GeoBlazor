namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class UtilityNetworkAssociationsContent : IProtobufSerializable<ContentSerializationRecord>
{
    /// <inheritdoc />
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            Description = Description,
            DisplayCount = DisplayCount,
            Title = Title
        };
    }
}