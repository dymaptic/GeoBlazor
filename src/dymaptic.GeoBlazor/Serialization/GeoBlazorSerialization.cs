using System.Runtime.CompilerServices;

namespace dymaptic.GeoBlazor.Serialization;

internal static class GeoBlazorSerialization
{
    static GeoBlazorSerialization()
    {
        JsonSerializerOptions = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true,
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
            Converters =
            {
                new NullableDateTimeConverter(),
                new NullableGuidConverter(),
                new LongConverter(),
                new IntConverter(),
                new StringConverter(),
                // ArcGIS reports an unrestricted print format or layout list as the single string "all", so every
                // property and getter of these types needs the converters, not only the ones that carry them.
                new PrintFormatReadOnlyListConverter(),
                new PrintLayoutReadOnlyListConverter()
            }
        };
    }

    public static JsonSerializerOptions JsonSerializerOptions { get; private set; }

    /// <summary>
    ///     The options to use when a custom converter writes a value nested inside its own output.
    /// </summary>
    /// <remarks>
    ///     GeoBlazor's own options carry the camelCase policy, the null-ignore policy, the primitive converters
    ///     and the cycle guard, but they do NOT know how to write a <see cref="DotNetObjectReference{T}" />:
    ///     <see cref="DotNetObjectReferenceJsonConverter" /> looks for a converter in the active options that
    ///     can handle one, and writes null when there is none. The JS interop's options DO carry that converter,
    ///     so a component serialized as an argument to a JS call has a live reference while the same component
    ///     nested in a union-typed property (which this class's converters serialize) got null. Every generated
    ///     callback on such a component - a SearchSource's getResults, a list-item modifier, a popup content
    ///     function - then failed with `dotNetObject.invokeMethodAsync is not a function`.
    ///     <para>
    ///         Neither set alone is right, so the caller's converters and GeoBlazor's are merged once per
    ///         incoming instance and cached. Options instances are expected to be long-lived and few, because
    ///         System.Text.Json caches its metadata per instance.
    ///     </para>
    /// </remarks>
    public static JsonSerializerOptions OptionsForNestedValue(JsonSerializerOptions options)
    {
        if (ReferenceEquals(options, JsonSerializerOptions))
        {
            return options;
        }

        return nestedOptionsCache.GetValue(options, static callerOptions =>
        {
            JsonSerializerOptions merged = new(callerOptions)
            {
                PropertyNamingPolicy = JsonSerializerOptions.PropertyNamingPolicy,
                PropertyNameCaseInsensitive = JsonSerializerOptions.PropertyNameCaseInsensitive,
                DefaultIgnoreCondition = JsonSerializerOptions.DefaultIgnoreCondition
            };

            foreach (JsonConverter converter in JsonSerializerOptions.Converters)
            {
                if (merged.Converters.All(c => c.Type != converter.Type))
                {
                    merged.Converters.Add(converter);
                }
            }

            return merged;
        });
    }

    private static readonly ConditionalWeakTable<JsonSerializerOptions, JsonSerializerOptions> nestedOptionsCache = new();

    public const string GET_PROPERTY = "GetProperty";
    public const string SET_PROPERTY = "SetProperty";
}