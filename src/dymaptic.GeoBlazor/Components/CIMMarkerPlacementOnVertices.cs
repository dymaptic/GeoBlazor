namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementOnVertices : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementOnVertices to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementOnVertices,
            PrimitiveName = PrimitiveName,
            AngleToLine = AngleToLine,
            Offset = Offset,
            PlaceOnControlPoints = PlaceOnControlPoints,
            PlaceOnEndPoints = PlaceOnEndPoints,
            PlaceOnRegularVertices = PlaceOnRegularVertices,
            PlacePerPart = PlacePerPart
        };
    }
}