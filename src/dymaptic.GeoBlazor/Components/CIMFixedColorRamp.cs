namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMFixedColorRamp : IProtobufSerializable<CIMColorRampBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMFixedColorRamp to its Protobuf serialization record.
    /// </summary>
    public CIMColorRampBaseSerializationRecord ToProtobuf()
    {
        return new CIMColorRampBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMColorRampBaseType.CIMFixedColorRamp,
            Colors = Colors?.SelectMany(c => c).ToArray()
        };
    }
}