using System.Buffers;

namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Collects the <see cref="EnumMemberAttribute" /> values an enum declares, keyed by the enum's
///     runtime <see cref="Type" />. This is the one place the reflection walk over an enum lives, so
///     <see cref="EnumMemberValueCache{T}" /> and the runtime-typed reconstruction paths all read a single
///     pass per enum type.
/// </summary>
internal sealed class EnumMemberLookup
{
    private EnumMemberLookup(IReadOnlyDictionary<string, object> literalToValue,
        IReadOnlyDictionary<object, string> valueToLiteral, IReadOnlyDictionary<decimal, object> numberToValue,
        IReadOnlyDictionary<string, object> jsonNumberToValue)
    {
        LiteralToValue = literalToValue;
        ValueToLiteral = valueToLiteral;
        NumberToValue = numberToValue;
        JsonNumberToValue = jsonNumberToValue;
    }

    /// <summary>
    ///     The enum value for each annotated member, keyed by wire literal.
    /// </summary>
    internal IReadOnlyDictionary<string, object> LiteralToValue { get; }

    /// <summary>
    ///     The wire literal for each annotated member, keyed by the boxed enum value.
    /// </summary>
    internal IReadOnlyDictionary<object, string> ValueToLiteral { get; }

    /// <summary>
    ///     The enum value for each member whose literal is a number, keyed by that literal's
    ///     <see cref="decimal" /> value. A JSON number token has no literal text to match, so a
    ///     numeric-literal enum reaches its member through this index.
    /// </summary>
    internal IReadOnlyDictionary<decimal, object> NumberToValue { get; }

    /// <summary>
    ///     The enum value for each member whose literal is a number, keyed by that literal's normalized
    ///     JSON number text. It catches a literal whose text the wire cannot repeat verbatim, such as one
    ///     with a leading zero. Two literals that normalize to one key are one number on the wire, so the
    ///     last declared wins, the same policy the decimal map carries.
    /// </summary>
    internal IReadOnlyDictionary<string, object> JsonNumberToValue { get; }

    /// <summary>
    ///     The lookup for an enum type, built once and shared by every caller. A type that is not an
    ///     enum yields an empty lookup rather than throwing, because the runtime-typed callers discover
    ///     the type from a property they do not control.
    /// </summary>
    internal static EnumMemberLookup For(Type enumType) => cache.GetOrAdd(enumType, Build);

    private static EnumMemberLookup Build(Type enumType)
    {
        Dictionary<string, object> literalToValue = new();
        Dictionary<object, string> valueToLiteral = new();
        Dictionary<decimal, object> numberToValue = new();
        Dictionary<string, object> jsonNumberToValue = new();

        if (enumType.IsEnum)
        {
            foreach (System.Reflection.FieldInfo field in enumType.GetFields(BindingFlags.Public | BindingFlags.Static))
            {
                EnumMemberAttribute? attribute = field.GetCustomAttribute<EnumMemberAttribute>();

                if (attribute?.Value is null)
                {
                    continue;
                }

                object value = field.GetValue(null)!;
                literalToValue[attribute.Value] = value;
                valueToLiteral[value] = attribute.Value;

                // Decimal keys `1` and `1.0` alike and keeps a long literal's every digit, which a
                // double key would lose past 2^53.
                if (decimal.TryParse(attribute.Value, NumberStyles.Float, CultureInfo.InvariantCulture,
                        out decimal numericValue))
                {
                    numberToValue[numericValue] = value;
                }

                // Normalized text catches a literal the decimal key cannot hold and the wire cannot write
                // with its own digits, such as a digit run with leading zeros.
                if (TryGetJsonNumberText(attribute.Value, out string jsonNumber))
                {
                    jsonNumberToValue[jsonNumber] = value;
                }
            }
        }

        return new EnumMemberLookup(literalToValue, valueToLiteral, numberToValue, jsonNumberToValue);
    }

    /// <summary>
    ///     Renders a literal the parser admits as a numeric shape (<c>-?\d+(\.\d+)?</c>) as valid JSON
    ///     number text at any magnitude, or returns <see langword="false" /> when the literal is not numeric.
    ///     JSON forbids a leading zero, which the parser's shape admits, so the integer part is normalized.
    /// </summary>
    internal static bool TryGetJsonNumberText(string literal, out string jsonNumber)
    {
        jsonNumber = literal;
        int start = literal.StartsWith('-') ? 1 : 0;

        if (start == literal.Length)
        {
            return false;
        }

        int integerEnd = literal.IndexOf('.');

        if (integerEnd < 0)
        {
            integerEnd = literal.Length;
        }

        if (integerEnd == start)
        {
            return false;
        }

        bool seenDecimalPoint = false;

        for (int i = start; i < literal.Length; i++)
        {
            if (literal[i] == '.')
            {
                if (seenDecimalPoint || i == start || i == literal.Length - 1)
                {
                    return false;
                }

                seenDecimalPoint = true;
            }
            else if (!char.IsAsciiDigit(literal[i]))
            {
                return false;
            }
        }

        int firstSignificant = start;

        while (firstSignificant < integerEnd - 1 && literal[firstSignificant] == '0')
        {
            firstSignificant++;
        }

        jsonNumber = (start == 1 ? "-" : "") + literal[firstSignificant..];

        return true;
    }

    private static readonly ConcurrentDictionary<Type, EnumMemberLookup> cache = new();
}

/// <summary>
///     Caches the literal-to-value and value-to-literal maps built from an enum's
///     <see cref="EnumMemberAttribute" /> declarations, keyed per closed generic type so the
///     reflection walk over <c>typeof(T)</c> only runs once instead of on every (de)serialization.
/// </summary>
/// <typeparam name="T">
///     The enum type being cached.
/// </typeparam>
internal static class EnumMemberValueCache<T> where T : struct, IConvertible
{
    public static readonly IReadOnlyDictionary<string, T> LiteralToValue;
    public static readonly IReadOnlyDictionary<T, string> ValueToLiteral;
    public static readonly IReadOnlyDictionary<decimal, T> NumberToValue;
    public static readonly IReadOnlyDictionary<string, T> JsonNumberToValue;

    static EnumMemberValueCache()
    {
        EnumMemberLookup lookup = EnumMemberLookup.For(typeof(T));
        Dictionary<string, T> literalToValue = new();
        Dictionary<T, string> valueToLiteral = new();
        Dictionary<decimal, T> numberToValue = new();
        Dictionary<string, T> jsonNumberToValue = new();

        // Typed copies, so the generic read and write paths stay boxing-free on every call. Assigning
        // rather than adding keeps the last-literal-wins tolerance the maps had before they were shared.
        foreach ((string literal, object value) in lookup.LiteralToValue)
        {
            literalToValue[literal] = (T)value;
        }

        foreach ((object value, string literal) in lookup.ValueToLiteral)
        {
            valueToLiteral[(T)value] = literal;
        }

        foreach ((decimal numericValue, object value) in lookup.NumberToValue)
        {
            numberToValue[numericValue] = (T)value;
        }

        foreach ((string jsonNumber, object value) in lookup.JsonNumberToValue)
        {
            jsonNumberToValue[jsonNumber] = (T)value;
        }

        LiteralToValue = literalToValue;
        ValueToLiteral = valueToLiteral;
        NumberToValue = numberToValue;
        JsonNumberToValue = jsonNumberToValue;
    }
}

/// <summary>
///     Converts an enum to/from its exact ArcGIS wire literal, declared per member via
///     <see cref="EnumMemberAttribute" />. The literal is the only place a member's wire spelling is
///     decided, so a value, a list of values, and the protobuf records all read one table. A member
///     with no attribute falls back to its own name.
/// </summary>
/// <typeparam name="T">
///     The enum type to convert.
/// </typeparam>
public class EnumMemberConverter<T> : JsonConverter<T> where T : struct, IConvertible
{
    /// <inheritdoc />
    public override T Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        // ArcGIS 5.x sends an object for some properties the model still types as a string enum
        // (`Popup.dockOptions.position` and `Legend.style` among them). `reader.GetString()` would throw
        // InvalidOperationException on that token, which faults the whole component and, in the browser
        // harness, the circuit with it. Treat an object or array token as unset instead.
        if (reader.TokenType == JsonTokenType.StartObject || reader.TokenType == JsonTokenType.StartArray)
        {
            Debug.WriteLine($"Expected a string for enum Type {typeof(T).Name} but found " +
                $"{reader.TokenType}; ignoring the value. If this error persists, please report to geoblazor@dymaptic.com.");

            reader.Skip();

            return default;
        }

        string? enumMemberValue = reader.GetString();

        if (enumMemberValue is null)
        {
            return default;
        }

        if (EnumMemberValueCache<T>.LiteralToValue.TryGetValue(enumMemberValue, out T value))
        {
            return value;
        }

        // Cache miss: the literal is not one this enum declares. Fall back to the esri-prefix/space/
        // type-name stripping the legacy kebab converter did, so an older wire value still reads back.
        // This is a read-only tolerance; nothing writes through it.
        string? fallback = enumMemberValue
            .KebabToPascalCase()
            .Replace("esri", string.Empty, StringComparison.OrdinalIgnoreCase)
            .Replace(" ", string.Empty, StringComparison.OrdinalIgnoreCase)
            .Replace(typeof(T).Name, string.Empty);

        try
        {
            return string.IsNullOrWhiteSpace(fallback) ? default : (T)Enum.Parse(typeof(T), fallback, true);
        }
        catch (Exception ex)
        {
            Debug.WriteLine(
                $"Error parsing enum value {enumMemberValue} for enum Type {typeof(T).Name}. If this error persists, please report to geoblazor@dymaptic.com.");
            Debug.WriteLine(ex);

            return default;
        }
    }

    /// <inheritdoc />
    public override void Write(Utf8JsonWriter writer, T value, JsonSerializerOptions options)
    {
        if (EnumMemberValueCache<T>.ValueToLiteral.TryGetValue(value, out string? literal))
        {
            writer.WriteStringValue(literal);

            return;
        }

        writer.WriteStringValue(value.ToString());
    }
}

/// <summary>
///     Converts a numeric-literal enum to and from its ArcGIS numeric wire value. The generator attaches
///     this converter to an enum whose members are int-, long- or double-typed literals,
///     because <see cref="EnumMemberConverter{T}" /> reads only a JSON string and faults on a JSON number.
///     A JSON number and its string form both read, and a numeric literal writes back as a number, while a
///     string literal still writes as a string so a mixed enum keeps the string path.
/// </summary>
/// <typeparam name="T">
///     The numeric enum type to convert.
/// </typeparam>
public class NumericEnumMemberConverter<T> : EnumMemberConverter<T> where T : struct, IConvertible
{
    /// <inheritdoc />
    public override T Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        if (reader.TokenType == JsonTokenType.Number)
        {
            if (reader.TryGetDecimal(out decimal numericValue)
                && EnumMemberValueCache<T>.NumberToValue.TryGetValue(numericValue, out T value))
            {
                return value;
            }

            // A literal the decimal key cannot hold (a digit run longer than decimal.MaxValue) still has a
            // declared member. The normalized map is the one lookup here, exactly as the decimal map is
            // for the decimal path, so a member whose literal normalizes onto another's resolves the same
            // way at either magnitude: the last declared wins.
            string raw = reader.HasValueSequence
                ? Encoding.UTF8.GetString(reader.ValueSequence.ToArray())
                : Encoding.UTF8.GetString(reader.ValueSpan);

            if (EnumMemberLookup.TryGetJsonNumberText(raw, out string normalizedRaw)
                && EnumMemberValueCache<T>.JsonNumberToValue.TryGetValue(normalizedRaw, out T normalizedValue))
            {
                return normalizedValue;
            }

            Debug.WriteLine($"Numeric value {raw} is not a declared member of enum Type "
                + $"{typeof(T).Name}; returning the default. If this error persists, please report to "
                + "geoblazor@dymaptic.com.");

            return default;
        }

        // A numeric string is an ordinary literal match, so the base string path still serves it.
        return base.Read(ref reader, typeToConvert, options);
    }

    /// <inheritdoc />
    public override void Write(Utf8JsonWriter writer, T value, JsonSerializerOptions options)
    {
        if (EnumMemberValueCache<T>.ValueToLiteral.TryGetValue(value, out string? literal)
            && EnumMemberLookup.TryGetJsonNumberText(literal, out string jsonNumber))
        {
            // The literal's own text is written, so a digit run beyond decimal stays a JSON number at
            // full precision instead of falling back to a string.
            writer.WriteRawValue(jsonNumber);

            return;
        }

        base.Write(writer, value, options);
    }
}

internal class EnumToTypeScriptEnumConverter<T> : JsonConverter<T> where T : notnull
{
    // Deliberately without the object/array guard EnumMemberConverter<T> carries. This converter serves the
    // TypeScript-export enums, several hundred of them, and none has been observed to receive an object where
    // a string is expected; adding the guard here would turn a real mismatch into a silent default across
    // that whole population rather than where the mismatch was actually seen.
    public override T Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        string? value = reader.GetString();

        try
        {
            return string.IsNullOrWhiteSpace(value) ? default! : (T)Enum.Parse(typeof(T), value, true);
        }
        catch (Exception ex)
        {
            Debug.WriteLine(
                "Error parsing enum value. If this error persists, please report to geoblazor@dymaptic.com.");
            Debug.WriteLine(ex);

            return default!;
        }
    }

    public override void Write(Utf8JsonWriter writer, T value, JsonSerializerOptions options)
    {
        string? stringVal = Enum.GetName(typeof(T), value);
        writer.WriteStringValue(stringVal);
    }
}

/// <summary>
///     Converts <see cref="LabelPlacement" /> to and from the two wire forms ArcGIS uses for
///     <c>LabelClass.labelPlacement</c>: the API form <c>esriServerPointLabelPlacementAboveCenter</c> on the
///     read side and the kebab-case JSON form <c>above-center</c> on the write side. This is one of the two
///     spelling converters that survive the move to <see cref="EnumMemberAttribute" /> literals, because one literal
///     can express only one of those forms. It no longer inherits the retired
///     <c>EnumToKebabCaseStringConverter</c>; it writes the member's own
///     <see cref="EnumMemberAttribute" /> literal through <c>ToWireValue</c> and keeps the API-form read.
/// </summary>
public class LabelPlacementStringConverter : JsonConverter<LabelPlacement>
{
    /// <inheritdoc />
    public override LabelPlacement Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        string? value = reader.GetString()
            ?.KebabToPascalCase()
            .Replace("esriServerPointLabelPlacement", string.Empty, StringComparison.OrdinalIgnoreCase);

        try
        {
            return value is not null
                ? (LabelPlacement)Enum.Parse(typeof(LabelPlacement), value, true)
                : default;
        }
        catch (Exception ex)
        {
            Debug.WriteLine(
                "Error parsing enum value. If this error persists, please report to geoblazor@dymaptic.com.");
            Debug.WriteLine(ex);

            return default;
        }
    }

    /// <inheritdoc />
    public override void Write(Utf8JsonWriter writer, LabelPlacement value, JsonSerializerOptions options)
    {
        writer.WriteStringValue(value.ToWireValue());
    }
}

/// <summary>
///     Converts an <see cref="IReadOnlyList{T}" /> of enum values to and from the ArcGIS wire literals each
///     member declares through <see cref="EnumMemberAttribute" />, so a collection and its element type use
///     one spelling table. A single string is read as a one-item list, which is what ArcGIS sends for a
///     collection that holds one value.
/// </summary>
internal class EnumMemberReadOnlyListConverter<T> : JsonConverter<IReadOnlyList<T>> where T : struct, Enum
{
    public override IReadOnlyList<T> Read(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options)
    {
        if (reader.TokenType != JsonTokenType.StartArray)
        {
            // check if the value is a single string
            if (reader.TokenType == JsonTokenType.String)
            {
                string? value = reader.GetString();

                if (value is not null)
                {
                    try
                    {
                        return (List<T>)[value.FromWireValue<T>()];
                    }
                    catch (Exception ex)
                    {
                        Debug.WriteLine(
                            $"Error parsing enum value {value} for enum Type {typeof(T).Name}. If this error persists, please report to geoblazor@dymaptic.com.");
                        Debug.WriteLine(ex);

                        return [];
                    }
                }
            }

            throw new JsonException("Expected start of array or a single string value.");
        }

        List<T> values = [];

        while (reader.Read() && reader.TokenType != JsonTokenType.EndArray)
        {
            if (reader.TokenType == JsonTokenType.String)
            {
                string? value = reader.GetString();

                if (value is not null)
                {
                    try
                    {
                        values.Add(value.FromWireValue<T>());
                    }
                    catch (Exception ex)
                    {
                        Debug.WriteLine(
                            $"Error parsing enum value {value} for enum Type {typeof(T).Name}. If this error persists, please report to geoblazor@dymaptic.com.");
                        Debug.WriteLine(ex);
                    }
                }
            }
            else
            {
                throw new JsonException("Expected string value in array.");
            }
        }

        return values;
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyList<T>? value, JsonSerializerOptions options)
    {
        if (value is null || !value.Any())
        {
            writer.WriteStartArray();
            writer.WriteEndArray();

            return;
        }

        writer.WriteStartArray();

        foreach (T item in value)
        {
            writer.WriteStringValue(item.ToWireValue());
        }

        writer.WriteEndArray();
    }
}

/// <summary>
///     The list binding for <see cref="ImageFormat" />, kept so the type the retirement named stays available
///     to a collection property. It adds nothing to <see cref="EnumMemberReadOnlyListConverter{T}" />: the
///     no-hyphen lowercase form that used to be the reason for this subclass (<c>png32</c>, where the kebab
///     transform produced <c>png-32</c>) now lives on the enum itself as the <see cref="EnumMemberAttribute" />
///     value, so one table serves the element type and the collection alike. No property names this type
///     today, and the retirement keeps it rather than deleting it.
/// </summary>
internal class ImageFormatReadonlyListConverter<T> : EnumMemberReadOnlyListConverter<T> where T : struct, Enum
{
}