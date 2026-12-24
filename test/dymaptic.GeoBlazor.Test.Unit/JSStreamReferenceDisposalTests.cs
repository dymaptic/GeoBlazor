using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using System.Text;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class JSStreamReferenceDisposalTests
{
    [TestMethod]
    public async Task ReadJSONDisposesOwnerOnSuccess()
    {
        TrackingJSStreamReference streamReference = CreateReference("\"result\"");

        string? result = await streamReference.ReadJsStreamReferenceAsJSON<string>();

        Assert.AreEqual("result", result);
        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReadJSONDisposesOwnerWhenReadFails()
    {
        TrackingJSStreamReference streamReference = new(new ThrowingReadStream());

        await Assert.ThrowsExactlyAsync<InvalidOperationException>(async () =>
            await streamReference.ReadJsStreamReferenceAsJSON<string>());

        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReadJSONDisposesOwnerWhenOpeningStreamIsCanceled()
    {
        using CancellationTokenSource cancellationTokenSource = new();
        cancellationTokenSource.Cancel();
        TrackingJSStreamReference streamReference = new(cancellationTokenSource.Token);

        await Assert.ThrowsExactlyAsync<TaskCanceledException>(async () =>
            await streamReference.ReadJsStreamReferenceAsJSON<string>(
                cancellationToken: cancellationTokenSource.Token));

        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReadProtobufDisposesOwnerOnSuccess()
    {
        TrackingJSStreamReference streamReference = CreateReference(string.Empty);

        IProtobufSerializable? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(
            streamReference, typeof(object));

        Assert.IsNull(result);
        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReadProtobufCollectionDisposesOwnerOnSuccess()
    {
        TrackingJSStreamReference streamReference = CreateReference(string.Empty);

        IProtobufSerializable[]? result = await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobufCollection(
            streamReference, typeof(object));

        Assert.IsNull(result);
        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReadProtobufDisposesOwnerWhenReadFails()
    {
        TrackingJSStreamReference streamReference = new(new ThrowingReadStream());

        // The reader reads the payload only once the return type resolves to a serialization record, so this test
        // names a record type that exists. ProtobufPayloadStreamTests covers the unmatched case, where the stream
        // is not read at all.
        await Assert.ThrowsExactlyAsync<InvalidOperationException>(async () =>
            await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(streamReference,
                typeof(MapColorSerializationRecord)));

        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReadProtobufDisposesOwnerWhenOpeningStreamIsCanceled()
    {
        using CancellationTokenSource cancellationTokenSource = new();
        cancellationTokenSource.Cancel();
        TrackingJSStreamReference streamReference = new(cancellationTokenSource.Token);

        await Assert.ThrowsExactlyAsync<TaskCanceledException>(async () =>
            await GeoBlazorSerializationData.ReadJsStreamReferenceAsProtobuf(streamReference, typeof(object),
                cancellationToken: cancellationTokenSource.Token));

        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReturnedStreamDisposesOwnerWithStream()
    {
        TrackingJSStreamReference streamReference = CreateReference("result");

        Stream result = (await streamReference.ReadJsStreamReferenceAsStream())!;

        Assert.AreEqual(0, streamReference.DisposeCount);

        await result.DisposeAsync();
        await result.DisposeAsync();

        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task ReturnedStreamSynchronouslyDisposesOwnerWithStream()
    {
        TrackingJSStreamReference streamReference = CreateReference("result");
        Stream result = (await streamReference.ReadJsStreamReferenceAsStream())!;

        result.Dispose();
        result.Dispose();

        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    [TestMethod]
    public async Task SynchronousDisposeCoordinatesIncompleteOwnerCleanup()
    {
        TrackingDisposalStream innerStream = new(Encoding.UTF8.GetBytes("result"));
        IncompleteDisposalJSStreamReference streamReference = new(innerStream);
        Stream result = (await streamReference.ReadJsStreamReferenceAsStream())!;
        Task synchronousDispose = Task.Run(result.Dispose);

        await streamReference.DisposalStarted.WaitAsync(TimeSpan.FromSeconds(5));

        try
        {
            Task completedTask = await Task.WhenAny(synchronousDispose, Task.Delay(TimeSpan.FromSeconds(1)));

            Assert.AreSame(synchronousDispose, completedTask,
                "Synchronous Stream.Dispose blocked on asynchronous owner cleanup.");

            ValueTask asynchronousDispose = result.DisposeAsync();

            Assert.IsFalse(asynchronousDispose.IsCompleted,
                "DisposeAsync did not await the owner cleanup started by Stream.Dispose.");
            Assert.AreEqual(1, innerStream.DisposeCount);
            Assert.AreEqual(1, streamReference.DisposeCount);

            streamReference.CompleteDisposal();
            await asynchronousDispose;
            await synchronousDispose;

            result.Dispose();
            await result.DisposeAsync();

            Assert.AreEqual(1, innerStream.DisposeCount);
            Assert.AreEqual(1, streamReference.DisposeCount);
        }
        finally
        {
            streamReference.CompleteDisposal();
            await synchronousDispose.WaitAsync(TimeSpan.FromSeconds(5));
        }
    }

    [TestMethod]
    public async Task SynchronousDisposeImmediatelyRethrowsInnerFailureWhileOwnerCleanupContinues()
    {
        InvalidOperationException expectedException = new("Dispose failed.");
        ThrowingDisposalStream innerStream = new(Encoding.UTF8.GetBytes("result"), expectedException);
        IncompleteDisposalJSStreamReference streamReference = new(innerStream);
        Stream result = (await streamReference.ReadJsStreamReferenceAsStream())!;
        Task<Exception?> synchronousDispose = Task.Run(() =>
        {
            try
            {
                result.Dispose();

                return null;
            }
            catch (Exception exception)
            {
                return exception;
            }
        });

        await streamReference.DisposalStarted.WaitAsync(TimeSpan.FromSeconds(5));

        try
        {
            Task completedTask = await Task.WhenAny(synchronousDispose, Task.Delay(TimeSpan.FromSeconds(1)));

            Assert.AreSame(synchronousDispose, completedTask,
                "Synchronous Stream.Dispose blocked on asynchronous owner cleanup.");
            Assert.AreSame(expectedException, await synchronousDispose,
                "Synchronous Stream.Dispose did not preserve the inner stream failure.");
            Assert.AreEqual(1, innerStream.DisposeCount);
            Assert.AreEqual(1, streamReference.DisposeCount);

            ValueTask asynchronousDispose = result.DisposeAsync();

            Assert.IsFalse(asynchronousDispose.IsCompleted,
                "DisposeAsync did not await the owner cleanup started by Stream.Dispose.");

            streamReference.CompleteDisposal();
            InvalidOperationException asynchronousException =
                await Assert.ThrowsExactlyAsync<InvalidOperationException>(async () => await asynchronousDispose);

            Assert.AreSame(expectedException, asynchronousException,
                "DisposeAsync did not preserve the inner stream failure.");
            Assert.AreEqual(1, innerStream.DisposeCount);
            Assert.AreEqual(1, streamReference.DisposeCount);
        }
        finally
        {
            streamReference.CompleteDisposal();
            await synchronousDispose.WaitAsync(TimeSpan.FromSeconds(5));
        }
    }

    [TestMethod]
    public async Task RepeatedSynchronousDisposeDoesNotRethrowOwnerCleanupFailure()
    {
        InvalidOperationException expectedException = new("Owner disposal failed.");
        IncompleteDisposalJSStreamReference streamReference =
            new(new MemoryStream(Encoding.UTF8.GetBytes("result")));
        Stream result = (await streamReference.ReadJsStreamReferenceAsStream())!;

        result.Dispose();
        await streamReference.DisposalStarted.WaitAsync(TimeSpan.FromSeconds(5));
        streamReference.FailDisposal(expectedException);

        InvalidOperationException asynchronousException =
            await Assert.ThrowsExactlyAsync<InvalidOperationException>(async () => await result.DisposeAsync());

        Assert.AreSame(expectedException, asynchronousException);
        result.Dispose();
        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    private static TrackingJSStreamReference CreateReference(string value)
    {
        return new TrackingJSStreamReference(new MemoryStream(Encoding.UTF8.GetBytes(value)));
    }

    private sealed class TrackingJSStreamReference : IJSStreamReference
    {
        public TrackingJSStreamReference(Stream stream)
        {
            _stream = stream;
        }

        public TrackingJSStreamReference(CancellationToken canceledToken)
        {
            _canceledToken = canceledToken;
        }

        public long Length => _stream?.Length ?? 0;

        public int DisposeCount { get; private set; }

        public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            return _stream is null
                ? ValueTask.FromCanceled<Stream>(_canceledToken)
                : ValueTask.FromResult(_stream);
        }

        public ValueTask DisposeAsync()
        {
            DisposeCount++;

            return ValueTask.CompletedTask;
        }

        private readonly CancellationToken _canceledToken;
        private readonly Stream? _stream;
    }

    private sealed class IncompleteDisposalJSStreamReference(Stream stream) : IJSStreamReference
    {
        public long Length => stream.Length;

        public int DisposeCount => _disposeCount;

        public Task DisposalStarted => _disposalStarted.Task;

        public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            return ValueTask.FromResult<Stream>(stream);
        }

        public ValueTask DisposeAsync()
        {
            Interlocked.Increment(ref _disposeCount);
            _disposalStarted.TrySetResult();

            return new ValueTask(_disposalCompletion.Task);
        }

        public void CompleteDisposal()
        {
            _disposalCompletion.TrySetResult();
        }

        public void FailDisposal(Exception exception)
        {
            _disposalCompletion.TrySetException(exception);
        }

        private readonly TaskCompletionSource _disposalCompletion =
            new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource _disposalStarted =
            new(TaskCreationOptions.RunContinuationsAsynchronously);
        private int _disposeCount;
    }

    private sealed class TrackingDisposalStream(byte[] buffer) : MemoryStream(buffer)
    {
        public int DisposeCount => _disposeCount;

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                Interlocked.Increment(ref _disposeCount);
            }

            base.Dispose(disposing);
        }

        private int _disposeCount;
    }

    private sealed class ThrowingDisposalStream(byte[] buffer, Exception exception) : MemoryStream(buffer)
    {
        public int DisposeCount => _disposeCount;

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                Interlocked.Increment(ref _disposeCount);

                throw exception;
            }

            base.Dispose(disposing);
        }

        private int _disposeCount;
    }

    private sealed class ThrowingReadStream : Stream
    {
        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => 0;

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
            throw new InvalidOperationException("Read failed.");
        }

        public override ValueTask<int> ReadAsync(Memory<byte> buffer,
            CancellationToken cancellationToken = default)
        {
            return ValueTask.FromException<int>(new InvalidOperationException("Read failed."));
        }

        public override long Seek(long offset, SeekOrigin origin)
        {
            throw new NotSupportedException();
        }

        public override void SetLength(long value)
        {
            throw new NotSupportedException();
        }

        public override void Write(byte[] buffer, int offset, int count)
        {
            throw new NotSupportedException();
        }
    }
}