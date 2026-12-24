using System.Buffers;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Reads a protobuf payload from a JavaScript data stream and deserializes it.
/// </summary>
/// <remarks>
///     protobuf-net deserializes from a <see cref="Stream" /> synchronously, but every JavaScript data stream
///     Blazor hands back — <c>RemoteJSDataStream</c> on Blazor Server, <c>PullFromJSDataStream</c> on WebAssembly
///     and in a WebView — throws <see cref="NotSupportedException" /> from <c>Read</c> and answers only
///     <c>ReadAsync</c>. A payload therefore has to be read before the serializer can see it on those hosts.
///     This reader keeps that read to a single right-sized buffer the serializer consumes directly, instead of
///     the <see cref="MemoryStream" /> that grew by doubling, allocated a fresh payload-sized copy on every call,
///     and was then read a second time. A stream the serializer can read as it stands is handed over untouched,
///     with no read at all.
///     <para>
///         The buffer comes from the process-wide shared array pool, so one array serves the next read instead of
///         becoming garbage. An array of payload size is a large object heap array either way, and the pool holds
///         what it is given until it next trims, so the saving is the per-call allocation rather than the size or
///         location of the array. The buffer is returned to the pool without being cleared, because clearing a
///         payload-sized array costs about as much as reading one; nothing can read the previous payload out of it
///         through this reader, which hands the serializer a slice of exactly the bytes it read.
///     </para>
/// </remarks>
internal static class ProtobufStreamReader
{
    /// <summary>
    ///     The most bytes requested in one read. Blazor's JavaScript data streams satisfy a read by marshaling
    ///     that many bytes across the interop boundary in a single call, so a payload is read in chunks rather
    ///     than in one payload-sized request.
    /// </summary>
    internal const int ReadChunkSize = 64 * 1024;

    /// <summary>
    ///     The most this reader rents up front, independently of the configured payload ceiling. A declared
    ///     length that overstates the payload cannot then demand a huge array before a single byte has arrived,
    ///     so a payload larger than this one is grown into as it is read rather than trusted up front — which
    ///     costs an extra copy per growth for a host that raised
    ///     <see cref="JsSyncManager.DefaultMaxPayloadSize" /> far above it.
    /// </summary>
    internal const int MaxInitialBufferSize = 64 * 1024 * 1024;

    /// <summary>
    ///     Deserializes the protobuf payload that <paramref name="stream" /> holds.
    /// </summary>
    /// <param name="stream">The stream to read. It is disposed by the caller that opened it.</param>
    /// <param name="declaredLength">
    ///     The length the JavaScript side declared for the payload, used only to size the first buffer rent.
    ///     The read stops at the end of the stream rather than at this value, so a stream that holds more or
    ///     less than it declared still reads correctly.
    /// </param>
    /// <param name="maxAllowedSize">
    ///     The largest payload this call accepts, in bytes. A stream that delivers more than it declared is
    ///     rejected once the bytes read would exceed this value, so <see cref="JsSyncManager.DefaultMaxPayloadSize" />
    ///     bounds the read itself rather than only the length the JavaScript side declared. A seekable stream is
    ///     handed to the serializer in place and is not checked against this value.
    /// </param>
    /// <param name="cancellationToken">A token to cancel the read.</param>
    /// <typeparam name="T">The protobuf serialization record to deserialize.</typeparam>
    internal static async Task<T> DeserializeAsync<T>(Stream stream, long declaredLength, long maxAllowedSize,
        CancellationToken cancellationToken)
        where T : class
    {
        if (stream.CanSeek)
        {
            // A seekable stream is one the serializer can read where it lies, so no payload-sized buffer is
            // needed and no byte moves before protobuf-net consumes it. Both streams Blazor itself hands back
            // report CanSeek == false, so this path serves a caller-supplied or in-process stream, and it assumes
            // such a stream also answers the synchronous read the serializer uses.
            cancellationToken.ThrowIfCancellationRequested();

            return Serializer.Deserialize<T>(stream)!;
        }

        byte[] buffer = ArrayPool<byte>.Shared.Rent(InitialBufferSize(declaredLength, maxAllowedSize));
        byte[]? overflow = null;
        int length = 0;

        try
        {
            while (true)
            {
                if (length == buffer.Length)
                {
                    // A full buffer is not evidence that more payload follows. Read one chunk into scratch space
                    // and grow only when those bytes turn out to exist, so a payload that exactly fills its
                    // buffer does not rent a double-sized array and copy itself into it before reading the end
                    // of the stream.
                    overflow ??= ArrayPool<byte>.Shared.Rent(ReadChunkSize);
                    int extra = await stream.ReadAsync(overflow.AsMemory(0, ReadSize(maxAllowedSize - length)),
                        cancellationToken);

                    if (extra == 0)
                    {
                        break;
                    }

                    if (extra > maxAllowedSize - length)
                    {
                        throw PayloadTooLarge(length + extra, maxAllowedSize);
                    }

                    buffer = GrowBuffer(buffer, length);
                    overflow.AsSpan(0, extra).CopyTo(buffer.AsSpan(length));
                    length += extra;

                    continue;
                }

                int read = await stream.ReadAsync(
                    buffer.AsMemory(length, Math.Min(Math.Min(ReadChunkSize, buffer.Length - length),
                        ReadSize(maxAllowedSize - length))), cancellationToken);

                if (read == 0)
                {
                    break;
                }

                if (read > maxAllowedSize - length)
                {
                    throw PayloadTooLarge(length + read, maxAllowedSize);
                }

                length += read;
            }

            // protobuf-net copies each field out of the source, so the buffer is safe to pool again as soon as
            // this returns.
            return Serializer.Deserialize<T>(buffer.AsMemory(0, length))!;
        }
        finally
        {
            ArrayPool<byte>.Shared.Return(buffer);

            if (overflow is not null)
            {
                ArrayPool<byte>.Shared.Return(overflow);
            }
        }
    }

    /// <summary>
    ///     The number of bytes to ask the stream for. The request stops one byte past the ceiling, so a payload
    ///     that ends exactly at the ceiling is not mistaken for an over-sized one, and a payload that continues
    ///     past it is rejected after one byte of excess rather than after a whole chunk of it.
    /// </summary>
    private static int ReadSize(long remainingAllowed)
    {
        // Compare before adding one: a ceiling of long.MaxValue would overflow the sum to a negative read size.
        return remainingAllowed >= ReadChunkSize ? ReadChunkSize : (int)(remainingAllowed + 1);
    }

    private static ArgumentOutOfRangeException PayloadTooLarge(long payloadLength, long maxAllowedSize)
    {
        return new ArgumentOutOfRangeException(nameof(maxAllowedSize), maxAllowedSize,
            JsSyncManager.PayloadSizeLimitMessage(payloadLength, maxAllowedSize));
    }

    private static int InitialBufferSize(long declaredLength, long maxAllowedSize)
    {
        long wanted = Math.Min(declaredLength, maxAllowedSize);

        return wanted <= ReadChunkSize
            ? ReadChunkSize
            : (int)Math.Min(wanted, MaxInitialBufferSize);
    }

    private static byte[] GrowBuffer(byte[] buffer, int length)
    {
        if (buffer.Length >= Array.MaxLength)
        {
            throw new InvalidOperationException(
                $"The protobuf payload is larger than {Array.MaxLength} bytes, the largest array this reader can hold.");
        }

        // Doubling past int.MaxValue would wrap to a negative length and fail inside the pool with an
        // ArgumentOutOfRangeException that says nothing about the payload.
        int target = buffer.Length > (Array.MaxLength / 2) ? Array.MaxLength : buffer.Length * 2;
        byte[] larger = ArrayPool<byte>.Shared.Rent(target);
        buffer.AsSpan(0, length).CopyTo(larger);
        ArrayPool<byte>.Shared.Return(buffer);

        return larger;
    }
}