namespace dymaptic.GeoBlazor.Components;

public partial class ImageElement
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public MediaElementSerializationRecord ToProtobuf()
    {
        return new MediaElementSerializationRecord(
            Type.ToWireValue(),
            Opacity,
            AnimationOptions?.ToProtobuf(),
            Georeference?.ToProtobuf(),
            Image?.ToProtobuf(),
            LayerId?.ToString(),
            null)
        {
            Id = Id.ToString()
        };
    }
}