namespace dymaptic.GeoBlazor.Model;

public partial record PolylineBarrier : Barrier
{
    /// <inheritdoc />
    public override string Type => nameof(PolylineBarrier);

    /// <inheritdoc />
    public NetworkFeatureSerializationRecord ToProtobuf()
    {
        return new NetworkFeatureSerializationRecord
        {
            Id = Id.ToString(),
            Type = "polyline-barrier",
            Geometry = Geometry?.ToProtobuf(),
            PopupTemplate = PopupTemplate?.ToProtobuf(),
            Name = Name,
            PolygonBarrierType = BarrierType?.ToWireValue()
        };
    }
}