namespace dymaptic.GeoBlazor.Model;

public partial record CornersGeoreference
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The ArcGIS discriminator identifying this arm of the <see cref="IMediaElementBaseGeoreference" /> union.
    ///     Getter-only so it also drives JSON discriminator resolution.
    /// </summary>
    public string Type => "corners";

    /// <inheritdoc />
    public MediaElementBaseGeoreferenceSerializationRecord ToProtobuf()
    {
        return new MediaElementBaseGeoreferenceSerializationRecord
        {
            Type = Type,
            BottomLeft = BottomLeft?.ToProtobuf(),
            BottomRight = BottomRight?.ToProtobuf(),
            TopLeft = TopLeft?.ToProtobuf(),
            TopRight = TopRight?.ToProtobuf()
        };
    }
}