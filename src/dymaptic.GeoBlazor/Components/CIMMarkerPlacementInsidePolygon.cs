namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementInsidePolygon : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementInsidePolygon to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementInsidePolygon,
            PrimitiveName = PrimitiveName,
            Clipping = Clipping?.ToString(),
            GridAngle = GridAngle,
            GridType = GridType?.ToString(),
            OffsetX = OffsetX,
            OffsetY = OffsetY,
            PlacePerPart = PlacePerPart,
            Randomness = Randomness,
            Seed = Seed,
            ShiftOddRows = ShiftOddRows,
            StepX = StepX,
            StepY = StepY
        };
    }
}