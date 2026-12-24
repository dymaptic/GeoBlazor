namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectCut : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectCut to its Protobuf serialization record.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMGeometricEffectBaseType.CIMGeometricEffectCut,
            PrimitiveName = PrimitiveName,
            BeginCut = BeginCut,
            EndCut = EndCut,
            Invert = Invert,
            MiddleCut = MiddleCut
        };
    }
}