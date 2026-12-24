namespace dymaptic.GeoBlazor.Model;

public partial record PolygonBarrier : Barrier
{
    /// <inheritdoc />
    public override string Type => nameof(PolygonBarrier);

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "polygon-barrier",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            Name = Name,
            PolygonBarrierType = BarrierType?.ToWireValue()
        };
    }
}