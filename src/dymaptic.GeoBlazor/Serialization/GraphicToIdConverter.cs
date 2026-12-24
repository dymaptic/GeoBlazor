namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     One-directional converter to just send the component Id to JS
/// </summary>
internal class GraphicToIdConverter : JsonConverter<Graphic>
{
    public override Graphic Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        throw new NotImplementedException();
    }

    public override void Write(Utf8JsonWriter writer, Graphic value, JsonSerializerOptions options)
    {
        writer.WriteRawValue(value.Id.ToString());
    }
}