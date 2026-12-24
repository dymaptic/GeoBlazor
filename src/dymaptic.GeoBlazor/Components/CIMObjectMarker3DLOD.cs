namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMObjectMarker3DLOD : IProtobufSerializable<CIMObjectMarker3DLODSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMObjectMarker3DLOD to its Protobuf serialization record.
    /// </summary>
    public CIMObjectMarker3DLODSerializationRecord ToProtobuf()
    {
        return new CIMObjectMarker3DLODSerializationRecord
        {
            Id = Id.ToString(),
            FaceCount = FaceCount,
            ModelURI = ModelURI
        };
    }
}