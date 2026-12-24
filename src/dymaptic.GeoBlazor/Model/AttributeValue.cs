namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Represents an ArcGIS attribute value that may be either a string or a number.
/// </summary>
[JsonConverter(typeof(AttributeValueConverter))]
[CodeGenerationIgnore]
public class AttributeValue : IEquatable<AttributeValue>
{
    /// <summary>
    ///     Creates an attribute value from a string.
    /// </summary>
    public AttributeValue(string stringVal)
    {
        ArgumentNullException.ThrowIfNull(stringVal);
        StringVal = stringVal;
    }

    /// <summary>
    ///     Creates an attribute value from a number.
    /// </summary>
    public AttributeValue(double numericVal)
    {
        NumericVal = numericVal;
    }

    /// <summary>
    ///     The string value, or <see langword="null"/> when this instance contains a number.
    /// </summary>
    public string? StringVal { get; }

    /// <summary>
    ///     The numeric value, or <see langword="null"/> when this instance contains a string.
    /// </summary>
    public double? NumericVal { get; }

    /// <summary>
    ///     Converts a string to an attribute value.
    /// </summary>
    public static implicit operator AttributeValue(string stringVal) => new(stringVal);

    /// <summary>
    ///     Converts a number to an attribute value.
    /// </summary>
    public static implicit operator AttributeValue(double numericVal) => new(numericVal);

    /// <inheritdoc />
    public bool Equals(AttributeValue? other)
    {
        if (other is null)
        {
            return false;
        }

        if (ReferenceEquals(this, other))
        {
            return true;
        }

        return StringVal == other.StringVal && NumericVal == other.NumericVal;
    }

    /// <inheritdoc />
    public override bool Equals(object? obj) => obj is AttributeValue other && Equals(other);

    /// <inheritdoc />
    public override int GetHashCode() => HashCode.Combine(StringVal, NumericVal);

    /// <summary>
    ///     Compares two attribute values.
    /// </summary>
    public static bool operator ==(AttributeValue? left, AttributeValue? right) => Equals(left, right);

    /// <summary>
    ///     Compares two attribute values.
    /// </summary>
    public static bool operator !=(AttributeValue? left, AttributeValue? right) => !Equals(left, right);

    /// <inheritdoc />
    public override string ToString() => StringVal ?? NumericVal!.Value.ToString(CultureInfo.InvariantCulture);
}

internal class AttributeValueConverter : JsonConverter<AttributeValue>
{
    public override AttributeValue Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        return reader.TokenType switch
        {
            JsonTokenType.String => new AttributeValue(reader.GetString()!),
            JsonTokenType.Number => new AttributeValue(reader.GetDouble()),
            _ => throw new JsonException($"Unexpected token {reader.TokenType} when parsing AttributeValue.")
        };
    }

    public override void Write(Utf8JsonWriter writer, AttributeValue value, JsonSerializerOptions options)
    {
        if (value.StringVal is not null)
        {
            writer.WriteStringValue(value.StringVal);
            return;
        }

        writer.WriteNumberValue(value.NumericVal!.Value);
    }
}