namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record CIMAnimatedSymbolProperties : IProtobufSerializable<CIMAnimatedSymbolPropertiesSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMAnimatedSymbolProperties to its Protobuf serialization record.
    /// </summary>
    public CIMAnimatedSymbolPropertiesSerializationRecord ToProtobuf()
    {
        return new CIMAnimatedSymbolPropertiesSerializationRecord
        {
            Duration = Duration,
            Easing = Easing?.ToString(),
            PlayAnimation = PlayAnimation,
            RandomizeStartSeed = RandomizeStartSeed,
            RandomizeStartTime = RandomizeStartTime,
            RepeatDelay = RepeatDelay,
            RepeatType = RepeatType?.ToString(),
            ReverseAnimation = ReverseAnimation,
            StartTimeOffset = StartTimeOffset
        };
    }
}