// HeadingLevelConverter survives the move to [EnumMember] literals: ArcGIS 5.x takes the widget heading
// (the Weather widget's headingLevel is 1-6), and EnumMemberConverter writes a string, so no
// [EnumMember] literal can express this enum's wire value.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     HTML heading levels for use in components such as <c>WeatherWidget</c> that allow users to specify the heading level of their title text for accessibility reasons.
/// </summary>
[JsonConverter(typeof(HeadingLevelConverter))]
[CodeGenerationIgnore]
public enum HeadingLevel
{
#pragma warning disable CS1591
    H1 = 1,
    H2 = 2,
    H3 = 3,
    H4 = 4,
    H5 = 5,
    H6 = 6
#pragma warning restore CS1591
}


internal class HeadingLevelConverter : JsonConverter<HeadingLevel>
{
    public override HeadingLevel Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        return reader.TokenType switch
        {
            JsonTokenType.Number => (HeadingLevel)reader.GetInt32(),
            // attempt to parse string as number after trimming "h" prefix
            // so it doesn't matter if the h is attached or not
            JsonTokenType.String => (HeadingLevel)int.Parse(reader.GetString()!.TrimStart(['h', 'H'])),
            _ => throw new JsonException($"Unexpected token parsing Heading. Expected Number or String, got {reader.TokenType}.")
        };
    }

    public override void Write(Utf8JsonWriter writer, HeadingLevel value, JsonSerializerOptions options)
    {
        writer.WriteNumberValue((int)value);
    }
}