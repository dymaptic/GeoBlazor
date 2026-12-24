namespace dymaptic.GeoBlazor.Options;

[ProtobufSerializable]
public partial record AnimationOptions : IProtobufSerializable<AnimationOptionsSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public AnimationOptionsSerializationRecord ToProtobuf()
    {
        return new AnimationOptionsSerializationRecord(Duration, Playing, RepeatDelay,
            RepeatType?.ToWireValue());
    }
}