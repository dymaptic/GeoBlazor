namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectArrow : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectArrow to its Protobuf serialization record.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMGeometricEffectBaseType.CIMGeometricEffectArrow,
            PrimitiveName = PrimitiveName,
            GeometricEffectArrowType = GeometricEffectArrowType?.ToString(),
            Width = Width
        };
    }
}