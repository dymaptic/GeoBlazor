namespace dymaptic.GeoBlazor.Model;

public partial record ExternalReferenceEnvelope : IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this ExternalReferenceEnvelope to its (discriminated) Protobuf serialization record.
    /// </summary>
    public ExternalReferenceGeometryBaseSerializationRecord ToProtobuf()
    {
        return new ExternalReferenceGeometryBaseSerializationRecord
        {
            Type = ExternalReferenceGeometryType.Envelope,
            Mmax = Mmax,
            Mmin = Mmin,
            SpatialReference = SpatialReference?.ToProtobuf(),
            Xmax = Xmax,
            Xmin = Xmin,
            Ymax = Ymax,
            Ymin = Ymin,
            Zmax = Zmax,
            Zmin = Zmin
        };
    }
}