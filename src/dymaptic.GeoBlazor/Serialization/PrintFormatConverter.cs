namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Converts an <see cref="IReadOnlyList{T}" /> of <see cref="PrintFormat" /> to and from the format names
///     the print service expects, taken from each member's <see cref="EnumMemberAttribute" />. ArcGIS expects
///     no hyphen in the numbered formats (<c>png32</c>, <c>png8</c>), which is why those members carry an
///     explicit literal rather than relying on the kebab conversion.
/// </summary>
internal class PrintFormatReadOnlyListConverter : JsonConverter<IReadOnlyList<PrintFormat>>
{
    public override IReadOnlyList<PrintFormat> Read(ref Utf8JsonReader reader, Type typeToConvert,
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

        List<PrintFormat> values = [];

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
            // if no values were read, return a list with the default "all" value
            values.Add(PrintFormat.All);
        }

        return values;
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyList<PrintFormat>? value, JsonSerializerOptions options)
    {
        if (value is null || !value.Any())
        {
            writer.WriteNullValue();

            return;
        }

        writer.WriteStartArray();

        foreach (PrintFormat item in value)
        {
            writer.WriteStringValue(item.ToWireValue());
        }

        writer.WriteEndArray();
    }

    private static PrintFormat Parse(string? value)
    {
        // empty or any unrecognized scalar maps to PrintFormat.All
        if (string.IsNullOrEmpty(value))
        {
            return PrintFormat.All;
        }

        try
        {
            return value.FromWireValue<PrintFormat>();
        }
        catch (Exception ex)
        {
            System.Diagnostics.Debug.WriteLine(
                $"Error parsing enum value {value} for enum Type {typeof(PrintFormat).Name}. If this error persists, please report to geoblazor@dymaptic.com.");
            System.Diagnostics.Debug.WriteLine(ex);

            return PrintFormat.All;
        }
    }
}