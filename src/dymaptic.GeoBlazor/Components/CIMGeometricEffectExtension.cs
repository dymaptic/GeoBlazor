namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectExtension : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectExtension to its Protobuf serialization record.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMGeometricEffectBaseType.CIMGeometricEffectExtension,
            PrimitiveName = PrimitiveName,
            Deflection = Deflection,
            Length = Length,
            Origin = Origin?.ToString()
        };
    }
}