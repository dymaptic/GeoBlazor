namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ExternalReferencePolygon : IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this ExternalReferencePolygon to its (discriminated) Protobuf serialization record.
    /// </summary>
    public ExternalReferenceGeometryBaseSerializationRecord ToProtobuf()
    {
        return new ExternalReferenceGeometryBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = ExternalReferenceGeometryType.Polygon,
            CurveRings = CurveRings?.ToArray(),
            HasM = HasM,
            HasZ = HasZ,
            Rings = Rings?.ToArray(),
            SpatialReference = SpatialReference?.ToProtobuf()
        };
    }
}