namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectAddControlPoints : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectAddControlPoints to its Protobuf serialization record.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMGeometricEffectBaseType.CIMGeometricEffectAddControlPoints,
            PrimitiveName = PrimitiveName,
            AngleTolerance = AngleTolerance
        };
    }
}