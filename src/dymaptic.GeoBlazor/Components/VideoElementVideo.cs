namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class VideoElementVideo : IProtobufSerializable<VideoElementVideoSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public VideoElementVideoSerializationRecord ToProtobuf()
    {
        return new VideoElementVideoSerializationRecord(
            VideoElementVideoString,
            LayerId?.ToString())
        {
            Id = Id.ToString()
        };
    }
}