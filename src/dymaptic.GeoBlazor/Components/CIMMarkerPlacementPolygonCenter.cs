namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementPolygonCenter : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementPolygonCenter to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementPolygonCenter,
            PrimitiveName = PrimitiveName,
            ClipAtBoundary = ClipAtBoundary,
            Method = Method?.ToString(),
            OffsetX = OffsetX,
            OffsetY = OffsetY,
            PlacePerPart = PlacePerPart
        };
    }
}