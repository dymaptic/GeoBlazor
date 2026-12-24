namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ImageMediaInfo
{
    /// <inheritdoc/>
    public override string Type => "image-media";


    /// <inheritdoc />
    public override MediaInfoSerializationRecord ToProtobuf()
    {
        return new MediaInfoSerializationRecord(Id.ToString(), "image-media")
        {
            AltText = AltText,
            Caption = Caption,
            Title = Title,
            Value = Value?.ToProtobuf(),
            RefreshInterval = RefreshInterval
        };
    }
}