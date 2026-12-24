namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectControlMeasureLine : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectControlMeasureLine to its Protobuf serialization record.
    ///     This orphan type implements ICIMGeometricEffect but has no value in
    ///     <see cref="CIMGeometricEffectBaseType" />, so it sets <c>IsControlMeasureLine</c> instead of <c>Type</c>.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            IsControlMeasureLine = true,
            PrimitiveName = PrimitiveName,
            Rule = Rule?.ToString()
        };
    }
}