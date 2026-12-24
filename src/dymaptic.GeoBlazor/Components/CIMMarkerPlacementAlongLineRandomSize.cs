namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementAlongLineRandomSize : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementAlongLineRandomSize to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementAlongLineRandomSize,
            PrimitiveName = PrimitiveName,
            AngleToLine = AngleToLine,
            Offset = Offset,
            ControlPointPlacement = ControlPointPlacement?.ToString(),
            CustomEndingOffset = CustomEndingOffset,
            Endings = Endings?.ToString(),
            OffsetAlongLine = OffsetAlongLine,
            PlacementTemplate = PlacementTemplate?.ToArray(),
            Randomization = Randomization?.ToString(),
            Seed = Seed
        };
    }
}