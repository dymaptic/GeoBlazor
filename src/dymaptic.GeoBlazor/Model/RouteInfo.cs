namespace dymaptic.GeoBlazor.Model;

public partial record RouteInfo
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "route-info",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            Name = Name,
            EndTime = NetworkFeatureSerializationRecord.ToUnixMs(EndTime),
            EndTimeOffset = EndTimeOffset,
            StartTime = NetworkFeatureSerializationRecord.ToUnixMs(StartTime),
            StartTimeOffset = StartTimeOffset,
            TotalDistance = TotalDistance,
            TotalDuration = TotalDuration
        };
    }
}