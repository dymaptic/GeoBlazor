namespace dymaptic.GeoBlazor.Serialization;

internal class MapComponentConverter : JsonConverter<MapComponent>
{
    public override MapComponent? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        return JsonSerializer.Deserialize(ref reader, typeToConvert, options) as MapComponent;
    }

    public override void Write(Utf8JsonWriter writer, MapComponent value, JsonSerializerOptions options)
    {
        // See SerializationCycleGuard: the nested Serialize below restarts depth tracking, so the guard is what
        // bounds a cyclic component graph rather than a stack overflow that would kill the circuit.
        if (SerializationCycleGuard.IsAlreadyWriting(value))
        {
            writer.WriteNullValue();

            return;
        }

        using IDisposable _ = SerializationCycleGuard.Enter(value, value.GetType().Name);

        JsonSerializer.Serialize(writer, value, value.GetType(), options);
    }
}