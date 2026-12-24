namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementAlongLineSameSize : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementAlongLineSameSize to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementAlongLineSameSize,
            PrimitiveName = PrimitiveName,
            AngleToLine = AngleToLine,
            Offset = Offset,
            ControlPointPlacement = ControlPointPlacement?.ToString(),
            CustomEndingOffset = CustomEndingOffset,
            OffsetAlongLine = OffsetAlongLine,
            PlacementTemplate = PlacementTemplate?.ToArray(),
            Endings = Endings?.ToString(),
            PlacePerPart = PlacePerPart
        };
    }
}