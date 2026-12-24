namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectDashes : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectDashes to its Protobuf serialization record.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMGeometricEffectBaseType.CIMGeometricEffectDashes,
            PrimitiveName = PrimitiveName,
            ControlPointEnding = ControlPointEnding?.ToString(),
            CustomEndingOffset = CustomEndingOffset,
            DashTemplate = DashTemplate?.ToArray(),
            LineDashEnding = LineDashEnding?.ToString(),
            OffsetAlongLine = OffsetAlongLine
        };
    }
}