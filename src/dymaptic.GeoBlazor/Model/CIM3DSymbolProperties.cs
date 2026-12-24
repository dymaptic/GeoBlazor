namespace dymaptic.GeoBlazor.Model;

public partial record CIM3DSymbolProperties : IProtobufSerializable<CIM3DSymbolPropertiesSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIM3DSymbolProperties to its Protobuf serialization record.
    /// </summary>
    public CIM3DSymbolPropertiesSerializationRecord ToProtobuf()
    {
        return new CIM3DSymbolPropertiesSerializationRecord
        {
            // Enum-direct: record fields are the Core enum types.
            DominantSizeAxis3D = DominantSizeAxis3D,
            RotationOrder3D = RotationOrder3D,
            ScaleY = ScaleY,
            ScaleZ = ScaleZ
        };
    }
}