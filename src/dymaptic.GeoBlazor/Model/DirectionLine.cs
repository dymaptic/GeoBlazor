namespace dymaptic.GeoBlazor.Model;

public partial record DirectionLine
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "direction-line",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            DirectionLineType = DirectionLineType?.ToWireValue(),
            Distance = Distance,
            Duration = Duration
        };
    }
}