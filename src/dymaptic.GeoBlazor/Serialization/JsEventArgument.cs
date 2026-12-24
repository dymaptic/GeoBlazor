namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     What one generated event handler receives: the serialized event payload, or a stream over that payload when
///     it is larger than the hosting mode's threshold. Exactly one of the two is set.
/// </summary>
/// <remarks>
///     A streamed event cost about 2.3 to 3.3 ms per event in Blazor Server against 0.7 to 1.0 ms for the text in
///     the call itself, and pointer and drag events repeat, so a payload under
///     <see cref="JsSyncManager.EventTextThreshold" /> crosses as text. Above it the stream keeps a payload of any
///     size working without touching SignalR's <c>MaximumReceiveMessageSize</c>. WebAssembly and Hybrid always
///     stream, because the measurement there found no gain.
///     <para>
///         The payload is not deserialized until the handler asks for it, because a handler that ignores a
///         disabled event should not pay for reading it.
///     </para>
/// </remarks>
/// <param name="JSON">The payload as <c>generateSerializableJson</c> produced it, including the <c>null</c> and
///     <c>empty-string</c> sentinels, or null when the payload streamed.</param>
/// <param name="Stream">The stream JavaScript created for a payload over the threshold, or null when the payload
///     arrived as text.</param>
public sealed record JsEventArgument(string? JSON, IJSStreamReference? Stream)
{
    /// <summary>
    ///     Reads the payload as <typeparamref name="T" />, through the same deserializer a method return uses, so
    ///     the event and return paths cannot drift apart.
    /// </summary>
    /// <typeparam name="T">The event type the handler declares.</typeparam>
    /// <returns>The payload, or the default of <typeparamref name="T" /> when the argument carries neither
    ///     form.</returns>
    internal async Task<T?> ReadAsync<T>()
    {
        return (T?)await ReadAsync(typeof(T));
    }

    /// <summary>
    ///     Reads the payload as a type the caller knows only at runtime, which is how the reactive watcher and
    ///     listener callbacks work: the handler delegate's parameter type is the payload type.
    /// </summary>
    /// <param name="payloadType">The type to deserialize the payload as.</param>
    internal async Task<object?> ReadAsync(Type payloadType)
    {
        if (Stream is { } streamReference)
        {
            return await streamReference.ReadJsStreamReferenceAsJSON(payloadType,
                JsSyncManager.DefaultMaxPayloadSize);
        }

        if (JSON is not { } json)
        {
            return null;
        }

        return IJSStreamReferenceExtensions.DeserializeJsJSON(json, payloadType,
            () => GeoBlazorSerialization.JsonSerializerOptions);
    }

    /// <summary>
    ///     Releases the stream, if any, without reading it. A handler that skips the payload (the component is
    ///     disposed, or no delegate is registered) calls this so the skipped delegate does not leave the browser
    ///     holding the bytes. Reading releases the stream on its own, and disposing a stream reference twice is a
    ///     no-op, so calling this after a read is harmless.
    /// </summary>
    internal async Task ReleaseAsync()
    {
        if (Stream is { } streamReference)
        {
            await streamReference.DisposeAsync();
        }
    }

    /// <summary>
    ///     Reads a callback argument that JavaScript wrapped with <c>buildSerializedCallbackArgument</c>: plain
    ///     <c>JSON.stringify</c> text, so a top-level string keeps its quotes and escapes and is never confused
    ///     with the bare-string form <see cref="ReadAsync{T}" /> accepts. The <c>null</c> text JavaScript writes for an
    ///     absent value reads as the default of <typeparamref name="T" />.
    /// </summary>
    /// <typeparam name="T">The single argument type, or the composite record for several arguments.</typeparam>
    internal async Task<T?> ReadValueAsync<T>()
    {
        string? text = Stream is { } streamReference
            ? await streamReference.ReadJsStreamReferenceAsText(JsSyncManager.DefaultMaxPayloadSize)
            : JSON;

        if (string.IsNullOrEmpty(text) || text == "null")
        {
            return default;
        }

        return JsonSerializer.Deserialize<T>(text, GeoBlazorSerialization.JsonSerializerOptions);
    }
}
