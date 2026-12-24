namespace dymaptic.GeoBlazor.Model;

public partial record PointBarrier : Barrier
{
    /// <inheritdoc />
    public override string Type => nameof(PointBarrier);

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "point-barrier",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            Name = Name,
            PointBarrierType = BarrierType?.ToWireValue(),
            FullEdge = FullEdge?.ToWireValue()
        };
    }
}