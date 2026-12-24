namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementOnLine : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementOnLine to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementOnLine,
            PrimitiveName = PrimitiveName,
            AngleToLine = AngleToLine,
            Offset = Offset,
            PlacePerPart = PlacePerPart,
            RelativeTo = RelativeTo?.ToString(),
            StartPointOffset = StartPointOffset
        };
    }
}