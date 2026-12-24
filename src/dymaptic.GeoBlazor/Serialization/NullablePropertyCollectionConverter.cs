namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Tries to deserialize an IReadOnlyList of properties. If it fails, it returns null.
/// </summary>
internal class NullablePropertyCollectionConverter<T> : JsonConverter<IReadOnlyList<T>?>

{
    public override IReadOnlyList<T>? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        return PropertyCollectionReader.TryRead<T>(ref reader, options, out IReadOnlyList<T>? list) ? list : null;
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyList<T>? value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, options);
    }

}

/// <summary>
///     Attempts to deserialize an IReadOnlyList of properties. Any items that are null will be skipped.
/// </summary>
internal class NonNullablePropertyCollectionConverter<T> : JsonConverter<IReadOnlyList<T>>
{
    public override IReadOnlyList<T> Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        return PropertyCollectionReader.TryRead<T>(ref reader, options, out IReadOnlyList<T>? list)
            ? list?.Where(item => item is not null).ToList() ?? []
            : [];
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyList<T> value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, options);
    }
}

internal static class PropertyCollectionReader
{
    /// <summary>
    ///     Reads a list from a copy of the reader, so a value that is not a valid list, such as an object or a string,
    ///     can be skipped whole. Catching the failure on the original reader would leave it partway through the
    ///     value, which System.Text.Json rejects as "read too much or not enough".
    /// </summary>
    public static bool TryRead<T>(ref Utf8JsonReader reader, JsonSerializerOptions options, out IReadOnlyList<T>? list)
    {
        Utf8JsonReader attempt = reader;

        try
        {
            list = JsonSerializer.Deserialize<IReadOnlyList<T>>(ref attempt, options);
            reader = attempt;

            return true;
        }
        catch (Exception)
        {
            // Any failure, not only a JsonException: a polymorphic element converter (Layer, for example) can also
            // throw NotSupportedException or InvalidOperationException for an element it cannot place.
            reader.Skip();
            list = null;

            return false;
        }
    }
}