namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Converts an <see cref="IReadOnlyList{T}" /> of <see cref="PrintLayout" /> to and from the layout names
///     the print service expects, taken from each member's <see cref="EnumMemberAttribute" />. An unset value,
///     and an empty list, both mean "every layout the service offers", which the enum spells
///     <see cref="PrintLayout.All" />.
/// </summary>
internal class PrintLayoutReadOnlyListConverter : JsonConverter<IReadOnlyList<PrintLayout>>
{
    public override IReadOnlyList<PrintLayout> Read(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options)
    {
        if (reader.TokenType != JsonTokenType.StartArray)
        {
            // check if the value is a single string
            if (reader.TokenType == JsonTokenType.String)
            {
                return [Parse(reader.GetString())];
            }

            throw new JsonException("Expected start of array or a single string value.");
        }

        List<PrintLayout> values = [];

        while (reader.Read() && reader.TokenType != JsonTokenType.EndArray)
        {
            if (reader.TokenType == JsonTokenType.String)
            {
                string? value = reader.GetString();

                if (value is not null)
                {
                    values.Add(Parse(value));
                }
            }
            else
            {
                throw new JsonException("Expected string value in array.");
            }
        }

        if (!values.Any())
        {
            values.Add(PrintLayout.All);
        }

        return values;
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyList<PrintLayout>? value, JsonSerializerOptions options)
    {
        if (value is null || !value.Any())
        {
            writer.WriteNullValue();

            return;
        }

        writer.WriteStartArray();

        foreach (PrintLayout item in value)
        {
            writer.WriteStringValue(item.ToWireValue());
        }

        writer.WriteEndArray();
    }

    private static PrintLayout Parse(string? value)
    {
        if (string.IsNullOrEmpty(value))
        {
            return PrintLayout.All;
        }

        try
        {
            return value.FromWireValue<PrintLayout>();
        }
        catch (Exception ex)
        {
            Debug.WriteLine(
                $"Error parsing enum value {value} for enum Type {typeof(PrintLayout).Name}. If this error persists, please report to geoblazor@dymaptic.com.");
            Debug.WriteLine(ex);

            return PrintLayout.All;
        }
    }
}