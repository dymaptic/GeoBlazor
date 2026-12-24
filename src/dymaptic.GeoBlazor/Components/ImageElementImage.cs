namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ImageElementImage : IProtobufSerializable<ImageElementImageSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public ImageElementImageSerializationRecord ToProtobuf()
    {
        return new ImageElementImageSerializationRecord(
            ImageElementImageImageData?.ToProtobuf(),
            ImageElementImageString,
            LayerId?.ToString())
        {
            Id = Id.ToString()
        };
    }
}