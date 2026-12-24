using Microsoft.JSInterop.Implementation;
using System.Runtime.CompilerServices;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Extension methods for <see cref="IJSStreamReference" /> to facilitate reading data from JavaScript streams.
/// </summary>
public static class IJSStreamReferenceExtensions
{
    internal static async Task<Stream?> ReadJsStreamReferenceAsStream(this IJSStreamReference jsStreamReference,
        long? maxAllowedSize = null, CancellationToken cancellationToken = default)
    {
        maxAllowedSize ??= JsSyncManager.DefaultMaxPayloadSize;

        return await jsStreamReference.OpenReadStreamWithOwnershipAsync(maxAllowedSize.Value, cancellationToken);
    }

    internal static async Task<Stream> OpenReadStreamWithOwnershipAsync(
        this IJSStreamReference jsStreamReference, long maxAllowedSize,
        CancellationToken cancellationToken = default)
    {
        try
        {
            // Blazor enforces the same comparison inside its stream reference, but its failure names only the
            // maxAllowedSize parameter, which no caller sets. Check first, so an over-sized response names the
            // settings a caller can actually raise.
            if (jsStreamReference.Length > maxAllowedSize)
            {
                throw new ArgumentOutOfRangeException(nameof(maxAllowedSize), maxAllowedSize,
                    JsSyncManager.PayloadSizeLimitMessage(jsStreamReference.Length, maxAllowedSize));
            }

            Stream stream = await jsStreamReference.OpenReadStreamAsync(maxAllowedSize, cancellationToken);

            return new OwnedJSStream(stream, jsStreamReference);
        }
        catch
        {
            await jsStreamReference.DisposeAsync();

            throw;
        }
    }

    /// <summary>
    ///     Convenience method to deserialize an <see cref="IJSStreamReference" /> to a specific .NET type.
    /// </summary>
    internal static async Task<T?> ReadJsStreamReferenceAsJSON<T>(this IJSStreamReference jsStreamReference,
        long? maxAllowedSize = null, CancellationToken cancellationToken = default)
    {
        maxAllowedSize ??= JsSyncManager.DefaultMaxPayloadSize;

        return (T?)await jsStreamReference.ReadJsStreamReferenceAsJSON(typeof(T), maxAllowedSize, cancellationToken);
    }

    /// <summary>
    ///     Reads the whole stream as text and releases the stream, leaving the text unparsed.
    /// </summary>
    internal static async Task<string> ReadJsStreamReferenceAsText(this IJSStreamReference jsStreamReference,
        long? maxAllowedSize = null, CancellationToken cancellationToken = default)
    {
        maxAllowedSize ??= JsSyncManager.DefaultMaxPayloadSize;

        await using Stream stream =
            await jsStreamReference.OpenReadStreamWithOwnershipAsync(maxAllowedSize.Value, cancellationToken);
        using StreamReader reader = new(stream, Encoding.UTF8, true, 1024, true);

        return await reader.ReadToEndAsync(cancellationToken);
    }

    /// <summary>
    ///     Convenience method to deserialize an <see cref="IJSStreamReference" /> to a specific .NET type.
    ///     This overload returns an <see cref="object" />, so the type does not need to be known at compile time.
    /// </summary>
    internal static async Task<object?> ReadJsStreamReferenceAsJSON(this IJSStreamReference jsStreamReference,
        Type returnType, long? maxAllowedSize = null, CancellationToken cancellationToken = default)
    {
        maxAllowedSize ??= JsSyncManager.DefaultMaxPayloadSize;

        await using Stream stream =
            await jsStreamReference.OpenReadStreamWithOwnershipAsync(maxAllowedSize.Value, cancellationToken);
        using StreamReader reader = new(stream, Encoding.UTF8, true, 1024, true);

        string json = await reader.ReadToEndAsync(cancellationToken);

        return DeserializeJsJSON(json, returnType, jsStreamReference.GetJsonSerializerOptions);
    }

    /// <summary>
    ///     Deserializes the text JavaScript's <c>generateSerializableJson</c> produced for a method return. The
    ///     streamed return and the single-call text return both end here, so the sentinels, the bare-string
    ///     handling and the interface resolution cannot drift between the two transports.
    /// </summary>
    /// <param name="json">The text JavaScript sent.</param>
    /// <param name="returnType">The type the caller asked for.</param>
    /// <param name="getOptions">
    ///     Resolves the serializer options, and only runs when the text needs the serializer at all: a sentinel,
    ///     string, or bool return never does.
    /// </param>
    internal static object? DeserializeJsJSON(string json, Type returnType, Func<JsonSerializerOptions> getOptions)
    {
        Type unwrappedType = GetUnwrappedType(returnType);

        if (unwrappedType == typeof(string))
        {
            json = json.Trim('"');
            return json == "null"
                ? null :
                json == "empty-string"
                    ? string.Empty
                    : json;
        }

        if (unwrappedType == typeof(bool))
        {
            if (bool.TryParse(json, out bool boolResult))
            {
                return boolResult;
            }

            return null;
        }

        if (json is "null" or "empty-string")
        {
            return null;
        }

        if (IsUnwrappedString(json))
        {
            // Serialize instead of wrapping the text in raw quotes, so a backslash, a double quote, or a control
            // character inside the payload is escaped instead of producing JSON that is corrupt or invalid.
            json = JsonSerializer.Serialize(json);
        }

        JsonSerializerOptions options = getOptions();

        if ((returnType.IsInterface || returnType.IsAbstract)
            && json.TrimStart().StartsWith('{')
            && returnType.GetCustomAttribute(typeof(JsonConverterAttribute)) is null)
        {
            // find the implementing types
            Type[] possibleTypes =
            [
                .. GeoBlazorMetaData.GeoblazorTypes
                    .Where(t => t.IsAssignableTo(returnType) && t is { IsClass: true, IsAbstract: false })
            ];

            if (possibleTypes.Length == 1)
            {
                // Deserialize using the found type
                return JsonSerializer.Deserialize(json, possibleTypes[0], options);
            }

            // check if there is a "Type" property in the JSON to help determine the correct type
            Dictionary<string, object>? properties = JsonSerializer.Deserialize<Dictionary<string, object>>(json, options);

            if (possibleTypes.Length > 1
                && properties is not null
                && properties.TryGetValue("type", out object? typeSerializedValue))
            {
                if (DiscriminatorResolver.Resolve(possibleTypes, typeSerializedValue.ToString()!) is { } discriminated)
                {
                    return JsonSerializer.Deserialize(json, discriminated, options);
                }

                var bestMatch = possibleTypes
                .Select(t => new
                {
                    Type = t,
                    MatchCount = t.GetProperties().Count(p => properties?.ContainsKey(p.Name.ToLowerFirstChar()) == true)
                })
                .OrderByDescending(m => m.MatchCount)
                .FirstOrDefault();

                if (bestMatch?.MatchCount > 0)
                {
                    // Deserialize using the closest type
                    return JsonSerializer.Deserialize(json, bestMatch.Type, options);
                }
            }
        }

        return JsonSerializer.Deserialize(json, returnType, options);
    }

    private static JsonSerializerOptions GetJsonSerializerOptions(this IJSStreamReference jsStreamReference)
    {
        // steal the private IJSRuntime from this instance
        IJSRuntime jsRuntime = (IJSRuntime)jsRuntimeFieldInfo.GetValue(jsStreamReference)!;

        return GetJsonSerializerOptionsForRuntime(jsRuntime);
    }

    /// <summary>
    ///     The per-runtime options for text that arrived through a JavaScript object reference rather than a
    ///     stream. A reference that is not Blazor's own (a test substitute) has no runtime to read, so it gets
    ///     GeoBlazor's static options, which lack only the element reference converter.
    /// </summary>
    internal static JsonSerializerOptions GetJsonSerializerOptionsForReference(IJSObjectReference jsObjectReference)
    {
        return jsObjectReference is JSObjectReference
            && objectReferenceRuntimeFieldInfo?.GetValue(jsObjectReference) is IJSRuntime jsRuntime
                ? GetJsonSerializerOptionsForRuntime(jsRuntime)
                : GeoBlazorSerialization.JsonSerializerOptions;
    }

    internal static JsonSerializerOptions GetJsonSerializerOptionsForRuntime(IJSRuntime jsRuntime)
    {
        // Tying the options to the runtime's lifetime is the point: the runtime belongs to a Blazor Server
        // circuit, so a strong-keyed cache would pin every circuit that ever read a JSON stream until the
        // process exits. The table tolerates the value referencing the key -- the options carry an
        // ElementReferenceConverter built on that runtime -- which a strong cache cannot.
        return serializerOptionsCache.GetValue(jsRuntime, static runtime =>
        {
            // copy the static options
            JsonSerializerOptions options = new(GeoBlazorSerialization.JsonSerializerOptions);

            // add the ElementReferenceConverter
            options.Converters.Add(new ElementReferenceConverter(new WebElementReferenceContext(runtime)));

            return options;
        });
    }

    private static Type GetUnwrappedType(Type type)
    {
        return type is { IsGenericType: true }
            && (type.GetGenericTypeDefinition() == typeof(Nullable<>))
            ? type.GenericTypeArguments[0]
            : type;
    }

    /// <summary>
    ///     Classifies the text of a payload read from a JavaScript stream. JavaScript serializes a non-object value
    ///     with <c>toString()</c>, so a string arrives as bare text while every other value arrives as a JSON literal,
    ///     object, or array. Only the bare text needs quoting to become valid JSON.
    /// </summary>
    private static bool IsUnwrappedString(string json)
    {
        string token = json.Trim();

        if (token.Length == 0)
        {
            return true;
        }

        // Decided from the token alone rather than from the declared return type, so a bare `true` or `false` is
        // never quoted into a string.
        if (token is "null" or "true" or "false")
        {
            return false;
        }

        if (token[0] is '{' or '[' or '"')
        {
            // An object, an array, or a quoted string is pre-serialized JSON only when the token is one complete
            // value. Bare text that merely begins with one of these characters (`"hello`, `{not json`) must be
            // quoted and escaped like any other bare text, or the deserializer throws on truncated JSON instead.
            return !IsCompleteJsonValue(token);
        }

        return !IsJsonNumber(token);
    }

    /// <summary>
    ///     Decides whether the token is one complete JSON value, read from the JSON grammar itself. A token that only
    ///     begins like JSON does not qualify: `"hello` is an unterminated string, and `{` or `[1,2` is an unclosed
    ///     structure. Either one reaches <see cref="JsonSerializer" /> as invalid JSON if it is not quoted first.
    /// </summary>
    private static bool IsCompleteJsonValue(string token)
    {
        byte[] utf8 = Encoding.UTF8.GetBytes(token);
        var reader = new Utf8JsonReader(utf8);
        int depth = 0;

        try
        {
            while (reader.Read())
            {
                if (reader.TokenType is JsonTokenType.StartObject or JsonTokenType.StartArray)
                {
                    depth++;
                }
                else if (reader.TokenType is JsonTokenType.EndObject or JsonTokenType.EndArray)
                {
                    depth--;
                }

                // The value must consume the whole token, so `{} {}` and `123abc` stay text.
                if (depth == 0)
                {
                    return reader.BytesConsumed == utf8.Length;
                }
            }
        }
        catch (JsonException)
        {
            return false;
        }

        return false;
    }

    /// <summary>
    ///     Decides whether the token is a number by the JSON grammar itself. <c>double.TryParse</c> accepts forms that
    ///     JSON rejects (<c>01234</c>, <c>+1</c>, <c>5.</c>, <c>.5</c>), and it reports a valid JSON number outside
    ///     <see cref="double" /> range (<c>1e400</c>, a long integer) as infinity, which this classifier would read as
    ///     bare text.
    /// </summary>
    private static bool IsJsonNumber(string token)
    {
        byte[] utf8 = Encoding.UTF8.GetBytes(token);
        var reader = new Utf8JsonReader(utf8);

        try
        {
            // The number token must consume the whole token, so `1 2` and `123abc` stay text.
            return reader.Read()
                && reader.TokenType == JsonTokenType.Number
                && reader.BytesConsumed == utf8.Length;
        }
        catch (JsonException)
        {
            return false;
        }
    }

    private static readonly System.Reflection.FieldInfo jsRuntimeFieldInfo = typeof(JSStreamReference)
        .GetField("_jsRuntime", BindingFlags.NonPublic | BindingFlags.Instance)!;
    private static readonly System.Reflection.FieldInfo? objectReferenceRuntimeFieldInfo = typeof(JSObjectReference)
        .GetField("_jsRuntime", BindingFlags.NonPublic | BindingFlags.Instance);
    private static readonly ConditionalWeakTable<IJSRuntime, JsonSerializerOptions> serializerOptionsCache = new();
}