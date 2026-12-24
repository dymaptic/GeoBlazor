namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMClippingPath : IProtobufSerializable<CIMClippingPathSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMClippingPath to its Protobuf serialization record.
    /// </summary>
    public CIMClippingPathSerializationRecord ToProtobuf()
    {
        return new CIMClippingPathSerializationRecord
        {
            Id = Id.ToString(),
            ClippingType = ClippingType?.ToString(),
            Path = Path is null
                ? null
                : ((IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>)Path).ToProtobuf()
        };
    }
}