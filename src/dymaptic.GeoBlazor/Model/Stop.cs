namespace dymaptic.GeoBlazor.Model;

public partial record Stop
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "stop",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            Name = Name,
            Sequence = Sequence,
            ArriveTime = NetworkFeatureSerializationRecord.ToUnixMs(ArriveTime),
            ArriveTimeOffset = ArriveTimeOffset,
            CurbApproach = CurbApproach?.ToWireValue(),
            DepartTime = NetworkFeatureSerializationRecord.ToUnixMs(DepartTime),
            DepartTimeOffset = DepartTimeOffset,
            LocationType = LocationType?.ToWireValue(),
            Status = Status?.ToWireValue(),
            TimeWindowEnd = NetworkFeatureSerializationRecord.ToUnixMs(TimeWindowEnd),
            TimeWindowStart = NetworkFeatureSerializationRecord.ToUnixMs(TimeWindowStart)
        };
    }
}