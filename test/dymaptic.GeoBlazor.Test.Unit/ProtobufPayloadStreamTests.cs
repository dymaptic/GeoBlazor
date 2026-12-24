using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.JSInterop;
using ProtoBuf;
using System.Buffers;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     The protobuf readers used to copy a whole payload into a <see cref="MemoryStream" /> before deserializing.
///     That copy grew by doubling, landed on the large object heap for a large response, and asked for
///     <see cref="CancellationToken.None" />, so the caller's token never reached it. These tests pin the
///     replacement: a stream the serializer can read is read where it lies, a stream Blazor's JavaScript data
///     streams resemble — asynchronous reads only — is read into one pooled buffer that the serializer consumes
///     directly, and a canceled call stops when it is canceled instead of reading the payload to the end.
/// </summary>
[DoNotParallelize]
[TestClass]
public class ProtobufPayloadStreamTests
{
    [TestMethod]
    public async Task ProtobufPayloadReadStopsWhenTheCallIsCanceled()
    {
        using CancellationTokenSource cancellationTokenSource = new();
        BlockingReadStream stream = new();
        TrackingStreamReference reference = new(stream);

        Task<IProtobufSerializable?> read = GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(MapColorSerializationRecord), cancellationToken: cancellationTokenSource.Token);

        // Cancel only once the read is in flight, so the test exercises the read itself rather than an entry check.
        await stream.ReadStarted.WaitAsync(TimeSpan.FromSeconds(5));
        cancellationTokenSource.Cancel();

        Task settled = await Task.WhenAny(read, Task.Delay(TimeSpan.FromSeconds(5)));

        Assert.AreSame(read, settled,
            "The protobuf payload read ignored the cancellation token and never stopped.");

        await Assert.ThrowsExactlyAsync<TaskCanceledException>(async () => await read);
        Assert.AreEqual(1, reference.DisposeCount, "A canceled read must still release the stream reference.");
    }

    [TestMethod]
    public async Task SeekableProtobufPayloadIsDeserializedWithoutAnIntermediateCopy()
    {
        TrackingStreamReference reference = new(new SyncOnlySeekableStream(SerializeMapColorPayload()));

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(MapColorSerializationRecord));

        Assert.IsInstanceOfType<MapColor>(result);
        Assert.AreEqual("red", ((MapColor)result!).HexOrNameValue);
    }

    [TestMethod]
    public async Task SeekableProtobufCollectionPayloadIsDeserializedWithoutAnIntermediateCopy()
    {
        using MemoryStream payload = new();
        Serializer.Serialize(payload, new MapColorCollectionSerializationRecord(
            [new MapColorSerializationRecord(null, "red")]));
        TrackingStreamReference reference = new(new SyncOnlySeekableStream(payload.ToArray()));

        IProtobufSerializable[]? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobufCollection(
            reference, typeof(MapColorSerializationRecord));

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        Assert.IsInstanceOfType<MapColor>(result[0]);
        Assert.AreEqual("red", ((MapColor)result[0]).HexOrNameValue);
    }

    /// <summary>
    ///     A payload large enough to matter has to be read before protobuf-net can see it on the hosts whose
    ///     streams are asynchronous-only, and that read used to allocate a payload-sized <see cref="MemoryStream" />
    ///     on every call. The buffer is pooled now, so the second and later calls reuse it. The padding is an
    ///     undeclared field, which the serializer skips without allocating, so the payload's size is what the
    ///     measurement is about instead of the object graph it deserializes into.
    /// </summary>
    [TestMethod]
    public async Task ProtobufPayloadReadReusesAPooledBufferInsteadOfAllocatingOnePerCall()
    {
        byte[] payload = PadWithUnknownField(SerializeMapColorPayload(), PaddingLength);

        await ReadProtobufPayload(payload);
        await ReadProtobufPayload(payload);

        // Every read here completes synchronously, so the measurement stays on one thread without the pool's
        // per-thread buffers being left behind by the awaits.
        int threadId = Environment.CurrentManagedThreadId;
        TrackingStreamReference reference = new(new AsyncOnlyStream(payload));
        long before = GC.GetAllocatedBytesForCurrentThread();

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(MapColorSerializationRecord));

        long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

        Assert.IsNotNull(result);
        Assert.AreEqual(threadId, Environment.CurrentManagedThreadId,
            "The measurement crossed threads, so the allocation figure is not this call's.");
        Assert.IsLessThan(payload.Length / 4L, allocated,
            $"Reading a {payload.Length} byte payload allocated {allocated} bytes; "
            + "the payload buffer is expected to come from the pool.");
    }

    [TestMethod]
    public async Task ProtobufReaderForwardsTheConfiguredAndPerCallPayloadLimits()
    {
        long shippedDefault = JsSyncManager.DefaultMaxPayloadSize;

        Assert.IsGreaterThan(0L, shippedDefault);
        Assert.IsLessThan(1_000_000_000L, shippedDefault, "1 GB must no longer be the default payload limit.");

        try
        {
            JsSyncManager.DefaultMaxPayloadSize = ConfiguredLimit;
            TrackingStreamReference configured = new(new AsyncOnlyStream(SerializeMapColorPayload()));

            await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(configured,
                typeof(MapColorSerializationRecord));

            Assert.AreEqual(ConfiguredLimit, configured.LastMaxAllowedSize,
                "The reader did not pass the configured default limit to the stream.");

            TrackingStreamReference perCall = new(new AsyncOnlyStream(SerializeMapColorPayload()));

            await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(perCall,
                typeof(MapColorSerializationRecord), PerCallLimit);

            Assert.AreEqual(PerCallLimit, perCall.LastMaxAllowedSize,
                "The per-call limit did not override the configured default.");
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = shippedDefault;
        }
    }

    /// <summary>
    ///     A ceiling of <see cref="long.MaxValue" /> used to overflow the read size to zero, so the reader stopped
    ///     before the first byte and deserialized an empty buffer into a default record without an error.
    /// </summary>
    [TestMethod]
    public async Task ProtobufPayloadIsReadWhenTheLimitIsLongMaxValue()
    {
        long shippedDefault = JsSyncManager.DefaultMaxPayloadSize;

        try
        {
            JsSyncManager.DefaultMaxPayloadSize = long.MaxValue;
            TrackingStreamReference reference = new(new AsyncOnlyStream(SerializeMapColorPayload()));

            IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
                typeof(MapColorSerializationRecord));

            Assert.IsInstanceOfType<MapColor>(result);
            Assert.AreEqual("red", ((MapColor)result!).HexOrNameValue);
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = shippedDefault;
        }
    }

    /// <summary>
    ///     A stream that holds more than it declared still deserializes: the reader grows its buffer as bytes
    ///     arrive rather than trusting the declared length. The padding is an undeclared field, so the payload is
    ///     large enough to grow the first buffer twice while the deserialized object stays the same size.
    /// </summary>
    [TestMethod]
    public async Task PayloadLargerThanItsDeclaredLengthIsGrownIntoAndDeserialized()
    {
        byte[] payload = PadWithUnknownField(SerializeMapColorPayload(), PaddingLength);
        TrackingStreamReference reference = new(new AsyncOnlyStream(payload))
        {
            DeclaredLength = 1024
        };

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(MapColorSerializationRecord));

        Assert.IsInstanceOfType<MapColor>(result);
        Assert.AreEqual("red", ((MapColor)result!).HexOrNameValue);
    }

    /// <summary>
    ///     The configured ceiling bounds the read, not only the length the stream declared. A stream that
    ///     declares a small length and then delivers more used to be read to its end and grown into, up to
    ///     <see cref="Array.MaxLength" />, which let a payload above the ceiling through. The read now stops the
    ///     moment the bytes it has taken would exceed the ceiling, naming the same settings the open-time check
    ///     names, and it does so after one byte of excess rather than after buffering the payload.
    /// </summary>
    [TestMethod]
    public async Task PayloadAboveTheConfiguredLimitIsRejectedWhileItIsRead()
    {
        long original = JsSyncManager.DefaultMaxPayloadSize;

        try
        {
            JsSyncManager.DefaultMaxPayloadSize = PerCallLimit;

            byte[] payload = PadWithUnknownField(SerializeMapColorPayload(), PaddingLength);
            AsyncOnlyStream stream = new(payload);
            TrackingStreamReference reference = new(stream)
            {
                // Under the ceiling, so the open-time check lets it through; the stream is what exceeds it.
                DeclaredLength = PerCallLimit / 2
            };

            ArgumentOutOfRangeException exception = await Assert.ThrowsExactlyAsync<ArgumentOutOfRangeException>(
                async () => await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
                    typeof(MapColorSerializationRecord)));

            Assert.IsTrue(exception.Message.Contains("GeoBlazor:MaxPayloadSize", StringComparison.Ordinal),
                $"The message should name the setting to raise, but reads: {exception.Message}");
            Assert.IsGreaterThanOrEqualTo(PerCallLimit, stream.BytesRead,
                "The payload must be rejected only once it reaches the ceiling, not before it is read.");
            Assert.IsLessThanOrEqualTo(PerCallLimit + 1, stream.BytesRead,
                "The reader buffered past the ceiling instead of stopping as soon as the payload passed it.");
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = original;
        }
    }

    /// <summary>
    ///     A stream that holds less than it declared still deserializes: the read stops at the end of the stream
    ///     rather than at the declared length. The declaration is deliberately far larger than the stream, so a
    ///     reader that trusted it instead of the end of the stream would fail rather than pass by accident.
    /// </summary>
    [TestMethod]
    public async Task PayloadSmallerThanItsDeclaredLengthIsDeserialized()
    {
        TrackingStreamReference reference = new(new AsyncOnlyStream(SerializeMapColorPayload()))
        {
            DeclaredLength = 8 * 1024 * 1024
        };

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(MapColorSerializationRecord));

        Assert.IsInstanceOfType<MapColor>(result);
        Assert.AreEqual("red", ((MapColor)result!).HexOrNameValue);
    }

    /// <summary>
    ///     A payload that ends exactly where its first buffer ends must not be read into a double-sized buffer:
    ///     a full buffer is not evidence that more payload follows. Payload and declaration are both one pool
    ///     bucket (1 MB), so growing would allocate twice the payload on top of the first rent.
    /// </summary>
    [TestMethod]
    public async Task PayloadThatExactlyFillsItsBufferIsNotGrownInto()
    {
        byte[] payload = PadToLength(SerializeMapColorPayload(), ExactFitLength);

        Assert.HasCount(ExactFitLength, payload, "The exact-fit payload is not the length it must be.");

        // Hold the arrays the reader would rent, so the measurement below cannot be satisfied out of a warm pool.
        // The other payload tests in this class leave 1 MB and 2 MB arrays in the shared pool, and a reader that
        // grew its buffer would then rent the 2 MB bucket for free and this assertion would pass anyway.
        byte[] heldInitialRent = ArrayPool<byte>.Shared.Rent(ExactFitLength);
        byte[] heldGrownRent = ArrayPool<byte>.Shared.Rent(2 * ExactFitLength);

        try
        {
            int threadId = Environment.CurrentManagedThreadId;
            TrackingStreamReference reference = new(new AsyncOnlyStream(payload));
            long before = GC.GetAllocatedBytesForCurrentThread();

            IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
                typeof(MapColorSerializationRecord));

            long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

            Assert.IsInstanceOfType<MapColor>(result);
            Assert.AreEqual(threadId, Environment.CurrentManagedThreadId,
                "The measurement crossed threads, so the allocation figure is not this call's.");
            Assert.IsLessThan(2 * (long)ExactFitLength, allocated,
                $"An exactly fitting payload allocated {allocated} bytes; it should not have grown into a second buffer.");
        }
        finally
        {
            ArrayPool<byte>.Shared.Return(heldInitialRent);
            ArrayPool<byte>.Shared.Return(heldGrownRent);
        }
    }

    /// <summary>
    ///     The ceiling is configurable from the host: the <c>GeoBlazor:MaxPayloadSize</c> key binds to
    ///     <see cref="GeoBlazorSettings.MaxPayloadSize" />, and registration copies it onto the process-wide
    ///     default. This is what the reader falls back to, so the whole configuration path is pinned here rather
    ///     than only the static it ends at.
    /// </summary>
    [TestMethod]
    public void RegisteringWithAConfiguredPayloadLimitCopiesItOntoTheDefault()
    {
        long original = JsSyncManager.DefaultMaxPayloadSize;

        try
        {
            IConfiguration configuration = new ConfigurationBuilder()
                .AddInMemoryCollection(new Dictionary<string, string?>
                {
                    [ConfiguredLimitKey] = ConfiguredLimit.ToString()
                })
                .Build();

            GeoBlazorSettings settings = configuration.GetSection("GeoBlazor").Get<GeoBlazorSettings>()!;

            Assert.AreEqual(ConfiguredLimit, settings.MaxPayloadSize,
                "The configuration key did not bind to GeoBlazorSettings.MaxPayloadSize.");

            DependencyExtension.AddGeoBlazor(new ServiceCollection(), configuration);

            Assert.AreEqual(ConfiguredLimit, JsSyncManager.DefaultMaxPayloadSize);
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = original;
        }
    }

    /// <summary>
    ///     A configured ceiling that is not positive would make every stream fail to open, so registration
    ///     rejects it instead of applying it.
    /// </summary>
    [TestMethod]
    public void RegisteringWithANonPositivePayloadLimitIsRejected()
    {
        long original = JsSyncManager.DefaultMaxPayloadSize;

        try
        {
            IConfiguration configuration = new ConfigurationBuilder()
                .AddInMemoryCollection(new Dictionary<string, string?>
                {
                    [ConfiguredLimitKey] = "0"
                })
                .Build();

            Assert.ThrowsExactly<ArgumentOutOfRangeException>(() =>
                DependencyExtension.AddGeoBlazor(new ServiceCollection(), configuration));

            Assert.AreEqual(original, JsSyncManager.DefaultMaxPayloadSize,
                "A rejected limit must not reach the process-wide default.");
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = original;
        }
    }

    /// <summary>
    ///     The public setter is the other way a host can set the ceiling, and it guards the same mistake.
    /// </summary>
    [TestMethod]
    public void SettingANonPositiveDefaultPayloadLimitIsRejected()
    {
        long original = JsSyncManager.DefaultMaxPayloadSize;

        try
        {
            Assert.ThrowsExactly<ArgumentOutOfRangeException>(() => JsSyncManager.DefaultMaxPayloadSize = 0);
            Assert.AreEqual(original, JsSyncManager.DefaultMaxPayloadSize);
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = original;
        }
    }

    /// <summary>
    ///     A host can also set the ceiling in code, and the reader has to reject a payload above it before the
    ///     stream is opened, naming the settings a caller can raise and still releasing the reference it never read.
    /// </summary>
    [TestMethod]
    public async Task PayloadAboveTheConfiguredLimitIsRejectedAndTheReferenceReleased()
    {
        long original = JsSyncManager.DefaultMaxPayloadSize;

        try
        {
            JsSyncManager.DefaultMaxPayloadSize = PerCallLimit;
            TrackingStreamReference reference = new(new AsyncOnlyStream(SerializeMapColorPayload()))
            {
                DeclaredLength = PerCallLimit + 1
            };

            ArgumentOutOfRangeException exception = await Assert.ThrowsExactlyAsync<ArgumentOutOfRangeException>(
                async () => await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
                    typeof(MapColorSerializationRecord)));

            Assert.IsTrue(exception.Message.Contains("GeoBlazor:MaxPayloadSize", StringComparison.Ordinal),
                $"The message should name the setting to raise, but reads: {exception.Message}");
            Assert.AreEqual(0L, reference.LastMaxAllowedSize,
                "The payload must be rejected before the stream is opened, so the reference must never be asked to open it.");
            Assert.AreEqual(1, reference.DisposeCount,
                "A payload rejected before the stream was opened must still release the reference.");
        }
        finally
        {
            JsSyncManager.DefaultMaxPayloadSize = original;
        }
    }

    /// <summary>
    ///     A return type with no serialization record cannot be deserialized from the payload, so the reader
    ///     discards the stream unread instead of copying a payload it will throw away.
    /// </summary>
    [TestMethod]
    public async Task UnmatchedProtobufReturnTypeDiscardsThePayloadUnread()
    {
        AsyncOnlyStream stream = new(SerializeMapColorPayload());
        TrackingStreamReference reference = new(stream);

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(object));

        Assert.IsNull(result);
        Assert.AreEqual(0, stream.ReadCount, "A payload with no matching record should not be read.");
        Assert.AreEqual(1, reference.DisposeCount);
    }

    private static async Task ReadProtobufPayload(byte[] payload)
    {
        TrackingStreamReference reference = new(new AsyncOnlyStream(payload));

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(reference,
            typeof(MapColorSerializationRecord));

        Assert.IsNotNull(result);
        Assert.AreEqual(1, reference.DisposeCount);
    }

    private static byte[] SerializeMapColorPayload()
    {
        using MemoryStream payload = new();
        Serializer.Serialize(payload, new MapColorSerializationRecord(null, "red"));

        return payload.ToArray();
    }

    /// <summary>
    ///     Appends an undeclared, length-delimited field. protobuf-net skips a field the record does not declare
    ///     without allocating for it, so the payload grows while the deserialized object does not.
    /// </summary>
    private static byte[] PadWithUnknownField(byte[] payload, int paddingLength)
    {
        using MemoryStream padded = new();
        padded.Write(payload);
        WriteVarint(padded, UnknownFieldKey);
        WriteVarint(padded, (ulong)paddingLength);
        padded.Write(new byte[paddingLength]);

        return padded.ToArray();
    }

    /// <summary>
    ///     Appends one undeclared field and sizes its padding so the whole payload is exactly
    ///     <paramref name="totalLength" /> bytes, which is what makes an exact buffer boundary reproducible.
    /// </summary>
    private static byte[] PadToLength(byte[] payload, int totalLength)
    {
        int fixedSize = payload.Length + VarintLength(UnknownFieldKey);
        int paddingLength = totalLength - fixedSize;

        // The padding length is itself a varint whose size shrinks with the value, so step down until the header
        // fits inside the target length.
        while ((paddingLength + VarintLength((ulong)paddingLength)) > (totalLength - fixedSize))
        {
            paddingLength--;
        }

        using MemoryStream padded = new();
        padded.Write(payload);
        WriteVarint(padded, UnknownFieldKey);
        WriteVarint(padded, (ulong)paddingLength);
        padded.Write(new byte[paddingLength]);

        return padded.ToArray();
    }

    private static int VarintLength(ulong value)
    {
        int length = 1;

        while (value >= 0x80)
        {
            value >>= 7;
            length++;
        }

        return length;
    }

    private static void WriteVarint(Stream stream, ulong value)
    {
        while (value >= 0x80)
        {
            stream.WriteByte((byte)(value | 0x80));
            value >>= 7;
        }

        stream.WriteByte((byte)value);
    }

    private const int UnknownFieldNumber = 900;
    private const int WireTypeLengthDelimited = 2;
    private const int UnknownFieldKey = (UnknownFieldNumber << 3) | WireTypeLengthDelimited;
    private const int PaddingLength = 2 * 1024 * 1024;
    private const int ExactFitLength = 1024 * 1024;
    private const long ConfiguredLimit = 512 * 1024 * 1024;
    private const long PerCallLimit = 4096;
    private const string ConfiguredLimitKey = "GeoBlazor:MaxPayloadSize";

    /// <summary>
    ///     Stands in for a JavaScript data stream: non-seekable, refusing synchronous reads, and answering
    ///     <c>ReadAsync</c> synchronously with the bytes it holds.
    /// </summary>
    private sealed class AsyncOnlyStream(byte[] payload) : Stream
    {
        public int ReadCount { get; private set; }

        public long BytesRead { get; private set; }

        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => payload.Length;

        public override long Position
        {
            get => _position;
            set => throw new NotSupportedException();
        }

        public override void Flush()
        {
        }

        public override int Read(byte[] buffer, int offset, int count)
        {
            throw new NotSupportedException("Synchronous reads are not supported.");
        }

        public override ValueTask<int> ReadAsync(Memory<byte> buffer,
            CancellationToken cancellationToken = default)
        {
            ReadCount++;
            int count = Math.Min(buffer.Length, payload.Length - _position);
            payload.AsSpan(_position, count).CopyTo(buffer.Span);
            _position += count;
            BytesRead += count;

            return ValueTask.FromResult(count);
        }

        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();

        public override void SetLength(long value) => throw new NotSupportedException();

        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();

        private int _position;
    }

    /// <summary>
    ///     Stands in for a stream the serializer can read as it lies: seekable and readable synchronously, but
    ///     with no asynchronous read at all, so any buffering step on the way in fails loudly.
    /// </summary>
    private sealed class SyncOnlySeekableStream(byte[] payload) : MemoryStream(payload)
    {
        public override Task<int> ReadAsync(byte[] buffer, int offset, int count,
            CancellationToken cancellationToken)
        {
            throw new NotSupportedException("Asynchronous reads are not supported.");
        }

        public override ValueTask<int> ReadAsync(Memory<byte> buffer,
            CancellationToken cancellationToken = default)
        {
            throw new NotSupportedException("Asynchronous reads are not supported.");
        }
    }

    /// <summary>
    ///     Holds the first read open until the test cancels the call, and signals when that read has started.
    /// </summary>
    private sealed class BlockingReadStream : Stream
    {
        public Task ReadStarted => _readStarted.Task;

        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => DeclaredLength;

        public override long Position
        {
            get => 0;
            set => throw new NotSupportedException();
        }

        public override void Flush()
        {
        }

        public override int Read(byte[] buffer, int offset, int count)
        {
            throw new NotSupportedException("Synchronous reads are not supported.");
        }

        public override async ValueTask<int> ReadAsync(Memory<byte> buffer,
            CancellationToken cancellationToken = default)
        {
            _readStarted.TrySetResult();
            await Task.Delay(Timeout.Infinite, cancellationToken);

            return 0;
        }

        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();

        public override void SetLength(long value) => throw new NotSupportedException();

        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();

        private const long DeclaredLength = 4096;
        private readonly TaskCompletionSource _readStarted =
            new(TaskCreationOptions.RunContinuationsAsynchronously);
    }

    private sealed class TrackingStreamReference(Stream stream) : IJSStreamReference
    {
        /// <summary>
        ///     Overrides the length the reference declares, so a test can hand the reader a declaration that
        ///     does not match what the stream holds.
        ///     </summary>
        public long? DeclaredLength { get; init; }

        public long Length => DeclaredLength ?? stream.Length;

        public long LastMaxAllowedSize { get; private set; }

        public int DisposeCount { get; private set; }

        public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            LastMaxAllowedSize = maxAllowedSize;

            return ValueTask.FromResult(stream);
        }

        public ValueTask DisposeAsync()
        {
            DisposeCount++;

            return ValueTask.CompletedTask;
        }
    }
}