namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ImageMediaInfoValue
{


    /// <inheritdoc />
    public MediaInfoValueSerializationRecord ToProtobuf()
    {
        return new MediaInfoValueSerializationRecord(Id.ToString(), LinkURL: LinkURL, SourceURL: SourceURL);
    }
}