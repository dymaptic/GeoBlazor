namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ExternalReferencePoint : IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this ExternalReferencePoint to its (discriminated) Protobuf serialization record.
    /// </summary>
    public ExternalReferenceGeometryBaseSerializationRecord ToProtobuf()
    {
        return new ExternalReferenceGeometryBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = ExternalReferenceGeometryType.Point,
            M = M,
            SpatialReference = SpatialReference?.ToProtobuf(),
            X = X,
            Y = Y,
            Z = Z
        };
    }
}