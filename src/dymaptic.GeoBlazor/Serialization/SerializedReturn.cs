namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     The answer of JavaScript's <c>invokeSerializedMethodForText</c>: the <c>generateSerializableJson</c> text of a
///     method return, or a stream over its encoded bytes when the text is over the threshold. Exactly one is set.
/// </summary>
/// <param name="JSON">The serialized return, including the <c>null</c> and <c>empty-string</c> sentinels.</param>
/// <param name="Stream">The stream JavaScript chose for a payload over the threshold, or for a binary result.</param>
internal sealed record SerializedReturn(string? JSON, IJSStreamReference? Stream);

/// <summary>
///     The answer of JavaScript's <c>invokeSerializedMethod</c> for a protobuf return: the payload as base64 text
///     when it fits under the threshold, or a stream reference over its bytes when it does not. Exactly one is set.
/// </summary>
/// <param name="Bytes">The protobuf payload, base64-encoded, for a return small enough to cross in the call.</param>
/// <param name="Stream">The stream JavaScript chose for a payload over the threshold.</param>
/// <remarks>
///     Base64 carries the bytes because an array nested inside an object argument does not survive Blazor's
///     serialization, while text does, and because the encoded length is what has to stay under SignalR's message
///     size limit in Blazor Server.
/// </remarks>
internal sealed record SerializedBinaryReturn(string? Bytes, IJSStreamReference? Stream)
{
    /// <summary>
    ///     The payload as a stream reference, which the caller reads and disposes: the reference JavaScript
    ///     returned, or one over the decoded bytes.
    /// </summary>
    /// <remarks>
    ///     Both protobuf readers take an <see cref="IJSStreamReference" />, so decoding into one keeps the
    ///     generated record dispatch, the payload size check and the disposal path shared between the two
    ///     transports.
    /// </remarks>
    internal IJSStreamReference? ToStreamReference()
    {
        if (Stream is not null)
        {
            return Stream;
        }

        return Bytes is null ? null : new MemoryStreamReference(Convert.FromBase64String(Bytes));
    }
}

/// <summary>
///     An <see cref="IJSStreamReference" /> over bytes that already crossed to .NET, so a payload that arrived as
///     base64 takes the same reader path as one that arrived as a stream.
/// </summary>
internal sealed class MemoryStreamReference : IJSStreamReference
{
    internal MemoryStreamReference(byte[] payload)
    {
        _payload = payload;
    }

    public long Length => _payload.Length;

    public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
        CancellationToken cancellationToken = default)
    {
        // The payload ceiling is checked against Length by the reader that opens this reference, so it is not
        // checked again here. A read-only stream over the payload keeps the bytes where they are, which lets the
        // protobuf reader hand them to the serializer in place instead of copying them.
        cancellationToken.ThrowIfCancellationRequested();

        return ValueTask.FromResult<Stream>(new MemoryStream(_payload, writable: false));
    }

    public ValueTask DisposeAsync()
    {
        return ValueTask.CompletedTask;
    }

    private readonly byte[] _payload;
}

/// <summary>
///     How a JavaScript method return crosses to .NET. See <see cref="JsSyncManager.SelectReturnTransport" />.
/// </summary>
internal enum ReturnTransport
{
    /// <summary>One interop call that returns a stream reference, which .NET then reads.</summary>
    Stream,

    /// <summary>One interop call that returns the serialized text, or a stream above the mode's threshold.</summary>
    Text
}
