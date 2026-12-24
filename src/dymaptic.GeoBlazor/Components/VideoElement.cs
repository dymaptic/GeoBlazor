namespace dymaptic.GeoBlazor.Components;

public partial class VideoElement
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public MediaElementSerializationRecord ToProtobuf()
    {
        return new MediaElementSerializationRecord(
            Type.ToWireValue(),
            Opacity,
            null,
            Georeference?.ToProtobuf(),
            null,
            LayerId?.ToString(),
            Video?.ToProtobuf())
        {
            Id = Id.ToString()
        };
    }
}