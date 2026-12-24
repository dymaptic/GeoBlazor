namespace dymaptic.GeoBlazor.Model;

public partial record DirectionPoint
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "direction-point",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            ArrivalTime = NetworkFeatureSerializationRecord.ToUnixMs(ArrivalTime),
            ArrivalTimeOffset = ArrivalTimeOffset,
            DirectionPointType = DirectionPointType?.ToWireValue(),
            DisplayText = DisplayText,
            Sequence = Sequence
        };
    }
}