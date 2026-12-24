using System.Text.Json;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Reads one argument out of the composite object a generated callback receives when JavaScript sends several
///     arguments in one envelope.
/// </summary>
internal static class CallbackArgumentExtensions
{
    /// <summary>
    ///     Reads the member JavaScript wrote under <paramref name="name" />, with the same serializer options a
    ///     single argument is read with.
    /// </summary>
    /// <param name="arguments">The composite object.</param>
    /// <param name="name">The camel-case parameter name the TypeScript half used as the member name.</param>
    /// <returns>The member, or the default of <typeparamref name="T" /> when JavaScript left it out or sent
    ///     <c>null</c>, which is how an omitted optional argument arrives.</returns>
    internal static T? ReadCallbackMember<T>(this JsonElement arguments, string name)
    {
        if (!arguments.TryGetProperty(name, out JsonElement member) || member.ValueKind == JsonValueKind.Null)
        {
            return default;
        }

        return member.Deserialize<T>(GeoBlazorSerialization.JsonSerializerOptions);
    }
}
