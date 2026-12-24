namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Reads both shapes ArcGIS uses for a legend style: the bare type name (<c>"classic"</c>, the default, or
///     <c>"card"</c>) and the <c>{ type, layout }</c> object. <see cref="LegendStyle" /> stays a component, so the V4
///     <c>&lt;LegendStyle&gt;</c> child markup keeps working.
/// </summary>
/// <remarks>
///     The object arm is read token by token, because deserializing <see cref="LegendStyle" /> from inside its own
///     converter would recurse.
/// </remarks>
internal class LegendStyleConverter : JsonConverter<LegendStyle>
{
    public override LegendStyle? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        switch (reader.TokenType)
        {
            case JsonTokenType.String:
                return new LegendStyle(JsonSerializer.Deserialize<LegendStyleType>(ref reader, options));
            case JsonTokenType.StartObject:
                return ReadObject(ref reader, options);
            default:
                reader.Skip();

                return null;
        }
    }

    public override void Write(Utf8JsonWriter writer, LegendStyle value, JsonSerializerOptions options)
    {
        writer.WriteStartObject();
        writer.WriteString("id", value.Id);

        if (value.Type is not null)
        {
            writer.WritePropertyName("type");
            JsonSerializer.Serialize(writer, value.Type.Value, options);
        }

        if (value.Layout is not null)
        {
            writer.WritePropertyName("layout");
            JsonSerializer.Serialize(writer, value.Layout.Value, options);
        }

        writer.WriteEndObject();
    }

    private static LegendStyle ReadObject(ref Utf8JsonReader reader, JsonSerializerOptions options)
    {
        LegendStyleType? type = null;
        LegendStyleLayout? layout = null;
        Guid? id = null;

        while (reader.Read() && reader.TokenType != JsonTokenType.EndObject)
        {
            string? propertyName = reader.GetString();
            reader.Read();

            if (reader.TokenType == JsonTokenType.Null)
            {
                continue;
            }

            switch (propertyName?.ToLowerInvariant())
            {
                case "type":
                    type = JsonSerializer.Deserialize<LegendStyleType>(ref reader, options);

                    break;
                case "layout":
                    layout = JsonSerializer.Deserialize<LegendStyleLayout>(ref reader, options);

                    break;
                case "id" when reader.TokenType == JsonTokenType.String && reader.TryGetGuid(out Guid parsedId):
                    id = parsedId;

                    break;
                default:
                    reader.Skip();

                    break;
            }
        }

        LegendStyle legendStyle = new(type, layout);

        if (id is not null)
        {
            legendStyle.Id = id.Value;
        }

        return legendStyle;
    }
}
