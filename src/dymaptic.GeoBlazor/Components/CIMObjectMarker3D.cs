namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMObjectMarker3D : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMObjectMarker3D to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMObjectMarker3D
        };
        PopulateMarker(record);
        // ObjectMarker3D uses the inherited Marker AnchorPoint (ExternalReferencePoint) -> geometry record field.
        record.AnchorPoint = AnchorPoint is null
            ? null
            : ((IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>)AnchorPoint).ToProtobuf();
        record.AnchorPointUnits = AnchorPointUnits?.ToString();
        record.Depth = Depth;
        record.IsRestricted = IsRestricted;
        record.LODs = LODs?
            .Select(l => ((IProtobufSerializable<CIMObjectMarker3DLODSerializationRecord>)l).ToProtobuf())
            .ToList();
        record.ModelURI = ModelURI;
        record.Thumbnail = Thumbnail;
        record.TintColor = TintColor?.ToArray();
        record.UseAnchorPoint = UseAnchorPoint;
        record.Width = Width;

        return record;
    }
}