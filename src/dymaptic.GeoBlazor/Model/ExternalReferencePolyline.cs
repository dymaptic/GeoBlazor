namespace dymaptic.GeoBlazor.Model;

public partial record ExternalReferencePolyline : IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this ExternalReferencePolyline to its (discriminated) Protobuf serialization record.
    /// </summary>
    public ExternalReferenceGeometryBaseSerializationRecord ToProtobuf()
    {
        return new ExternalReferenceGeometryBaseSerializationRecord
        {
            Type = ExternalReferenceGeometryType.Polyline,
            CurvePath = CurvePath?.ToArray(),
            HasM = HasM,
            HasZ = HasZ,
            Paths = Paths?.ToArray(),
            SpatialReference = SpatialReference?.ToProtobuf()
        };
    }
}