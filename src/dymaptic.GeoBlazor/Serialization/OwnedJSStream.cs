using System.Runtime.ExceptionServices;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Couples an opened JavaScript data stream to the reference that owns it.
/// </summary>
internal sealed class OwnedJSStream(Stream stream, IJSStreamReference owner) : Stream
{
    public override bool CanRead => stream.CanRead;

    public override bool CanSeek => stream.CanSeek;

    public override bool CanTimeout => stream.CanTimeout;

    public override bool CanWrite => stream.CanWrite;

    public override long Length => stream.Length;

    public override long Position
    {
        get => stream.Position;
        set => stream.Position = value;
    }

    public override int ReadTimeout
    {
        get => stream.ReadTimeout;
        set => stream.ReadTimeout = value;
    }

    public override int WriteTimeout
    {
        get => stream.WriteTimeout;
        set => stream.WriteTimeout = value;
    }

    public override void Flush()
    {
        stream.Flush();
    }

    public override Task FlushAsync(CancellationToken cancellationToken)
    {
        return stream.FlushAsync(cancellationToken);
    }

    public override int Read(byte[] buffer, int offset, int count)
    {
        return stream.Read(buffer, offset, count);
    }

    public override int Read(Span<byte> buffer)
    {
        return stream.Read(buffer);
    }

    public override Task<int> ReadAsync(byte[] buffer, int offset, int count,
        CancellationToken cancellationToken)
    {
        return stream.ReadAsync(buffer, offset, count, cancellationToken);
    }

    public override ValueTask<int> ReadAsync(Memory<byte> buffer,
        CancellationToken cancellationToken = default)
    {
        return stream.ReadAsync(buffer, cancellationToken);
    }

    public override int ReadByte()
    {
        return stream.ReadByte();
    }

    public override long Seek(long offset, SeekOrigin origin)
    {
        return stream.Seek(offset, origin);
    }

    public override void SetLength(long value)
    {
        stream.SetLength(value);
    }

    public override void Write(byte[] buffer, int offset, int count)
    {
        stream.Write(buffer, offset, count);
    }

    public override void Write(ReadOnlySpan<byte> buffer)
    {
        stream.Write(buffer);
    }

    public override Task WriteAsync(byte[] buffer, int offset, int count,
        CancellationToken cancellationToken)
    {
        return stream.WriteAsync(buffer, offset, count, cancellationToken);
    }

    public override ValueTask WriteAsync(ReadOnlyMemory<byte> buffer,
        CancellationToken cancellationToken = default)
    {
        return stream.WriteAsync(buffer, cancellationToken);
    }

    public override void WriteByte(byte value)
    {
        stream.WriteByte(value);
    }

    public override async ValueTask DisposeAsync()
    {
        try
        {
            await GetOrStartDisposal(disposeSynchronously: false, out _);
        }
        finally
        {
            GC.SuppressFinalize(this);
        }
    }

    protected override void Dispose(bool disposing)
    {
        try
        {
            if (disposing)
            {
                Task disposalTask = GetOrStartDisposal(disposeSynchronously: true, out bool disposalStarted);

                if (disposalStarted && disposalTask.IsCompleted)
                {
                    disposalTask.GetAwaiter().GetResult();
                }
            }
        }
        finally
        {
            base.Dispose(disposing);
        }
    }

    private Task GetOrStartDisposal(bool disposeSynchronously, out bool disposalStarted)
    {
        TaskCompletionSource? disposalCompletion = null;
        Task disposalTask;

        lock (_disposeLock)
        {
            if (_disposeTask is null)
            {
                disposalCompletion = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
                _disposeTask = disposalCompletion.Task;
            }

            disposalTask = _disposeTask;
        }

        if (disposalCompletion is not null)
        {
            disposalStarted = true;

            if (disposeSynchronously)
            {
                _ = disposalTask.ContinueWith(static completedTask => _ = completedTask.Exception,
                    CancellationToken.None, TaskContinuationOptions.ExecuteSynchronously |
                                            TaskContinuationOptions.OnlyOnFaulted, TaskScheduler.Default);
                DisposeSynchronously(disposalCompletion);
            }
            else
            {
                _ = CompleteDisposalAsync(disposalCompletion);
            }
        }
        else
        {
            disposalStarted = false;
        }

        return disposalTask;
    }

    private void DisposeSynchronously(TaskCompletionSource disposalCompletion)
    {
        ExceptionDispatchInfo? streamException = null;

        try
        {
            stream.Dispose();
        }
        catch (Exception exception)
        {
            streamException = ExceptionDispatchInfo.Capture(exception);
        }

        _ = CompleteSynchronousDisposalAsync(disposalCompletion, streamException);
        streamException?.Throw();
    }

    private async Task CompleteSynchronousDisposalAsync(TaskCompletionSource disposalCompletion,
        ExceptionDispatchInfo? streamException)
    {
        try
        {
            await owner.DisposeAsync();
            streamException?.Throw();
            disposalCompletion.TrySetResult();
        }
        catch (OperationCanceledException exception)
        {
            disposalCompletion.TrySetCanceled(exception.CancellationToken);
        }
        catch (Exception exception)
        {
            disposalCompletion.TrySetException(exception);
        }
    }

    private async Task CompleteDisposalAsync(TaskCompletionSource disposalCompletion)
    {
        try
        {
            try
            {
                await stream.DisposeAsync();
            }
            finally
            {
                await owner.DisposeAsync();
            }

            disposalCompletion.TrySetResult();
        }
        catch (OperationCanceledException exception)
        {
            disposalCompletion.TrySetCanceled(exception.CancellationToken);
        }
        catch (Exception exception)
        {
            disposalCompletion.TrySetException(exception);
        }
    }

    private readonly object _disposeLock = new();
    private Task? _disposeTask;
}