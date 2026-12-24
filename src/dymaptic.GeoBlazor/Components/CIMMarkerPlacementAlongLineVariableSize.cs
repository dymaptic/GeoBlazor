namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerPlacementAlongLineVariableSize : IProtobufSerializable<CIMMarkerPlacementBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerPlacementAlongLineVariableSize to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerPlacementBaseSerializationRecord ToProtobuf()
    {
        return new CIMMarkerPlacementBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMMarkerPlacementBaseType.CIMMarkerPlacementAlongLineVariableSize,
            PrimitiveName = PrimitiveName,
            AngleToLine = AngleToLine,
            Offset = Offset,
            ControlPointPlacement = ControlPointPlacement?.ToString(),
            CustomEndingOffset = CustomEndingOffset,
            Endings = Endings?.ToString(),
            OffsetAlongLine = OffsetAlongLine,
            PlacementTemplate = PlacementTemplate?.ToArray(),
            MaxRandomOffset = MaxRandomOffset,
            MaxZoom = MaxZoom,
            MinZoom = MinZoom,
            NumberOfSizes = NumberOfSizes,
            Seed = Seed,
            VariationMethod = VariationMethod?.ToString()
        };
    }
}