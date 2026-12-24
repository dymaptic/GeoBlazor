namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMLinearContinuousColorRamp : IProtobufSerializable<CIMColorRampBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMLinearContinuousColorRamp to its Protobuf serialization record.
    /// </summary>
    public CIMColorRampBaseSerializationRecord ToProtobuf()
    {
        return new CIMColorRampBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMColorRampBaseType.CIMLinearContinuousColorRamp,
            FromColor = FromColor?.ToArray(),
            ToColor = ToColor?.ToArray()
        };
    }
}