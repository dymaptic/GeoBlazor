namespace dymaptic.GeoBlazor.Model;

public partial record ControlPointsGeoreference
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The ArcGIS discriminator identifying this arm of the <see cref="IMediaElementBaseGeoreference" /> union.
    ///     Getter-only so it also drives JSON discriminator resolution.
    /// </summary>
    public string Type => "control-points";

    /// <inheritdoc />
    public MediaElementBaseGeoreferenceSerializationRecord ToProtobuf()
    {
        return new MediaElementBaseGeoreferenceSerializationRecord
        {
            Type = Type,
            ControlPoints = ControlPoints?.Select(c => c.ToProtobuf()).ToArray(),
            Width = Width,
            Height = Height
        };
    }
}