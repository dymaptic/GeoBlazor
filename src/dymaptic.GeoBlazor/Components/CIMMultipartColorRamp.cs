namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMultipartColorRamp : IProtobufSerializable<CIMColorRampBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMultipartColorRamp to its Protobuf serialization record.
    /// </summary>
    public CIMColorRampBaseSerializationRecord ToProtobuf()
    {
        return new CIMColorRampBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMColorRampBaseType.CIMMultipartColorRamp,
            ColorRamps = ColorRamps?
                .Select(r => ((IProtobufSerializable<CIMColorRampBaseSerializationRecord>)r).ToProtobuf())
                .ToList(),
            Weights = Weights?.ToArray()
        };
    }
}