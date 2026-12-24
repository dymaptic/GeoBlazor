using Microsoft.JSInterop;
using Microsoft.JSInterop.Implementation;
using Microsoft.JSInterop.Infrastructure;
using System.Reflection;
using System.Text;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Builds a real <see cref="JSStreamReference" /> over a fixed payload, the shape a JavaScript return takes
///     on its way through <c>JsSyncManager.InvokeJsMethod</c>.
/// </summary>
/// <remarks>
///     A substitute <see cref="IJSStreamReference" /> is not enough: the JSON reader resolves its serializer
///     options from the reference's own <see cref="JSRuntime" /> by reflection. The constructor is internal to
///     Microsoft.JSInterop, so the factory supplies a runtime that hands back the payload bytes, and marks the
///     reference disposed: the reader's ownership wrapper disposes it on the way out, and an undisposed
///     reference would try to call back into JavaScript.
/// </remarks>
internal static class JSStreamReferenceFactory
{
    public static JSStreamReference Create(string payload)
    {
        byte[] bytes = Encoding.UTF8.GetBytes(payload);
        var reference = (JSStreamReference)Activator.CreateInstance(typeof(JSStreamReference),
            BindingFlags.Instance | BindingFlags.NonPublic, binder: null,
            args: [new PayloadJSRuntime(bytes), 1L, (long)bytes.Length], culture: null)!;

        typeof(JSObjectReference).GetProperty("Disposed", BindingFlags.Instance | BindingFlags.NonPublic)!
            .SetValue(reference, true);

        return reference;
    }

    /// <summary>
    ///     Builds a real <see cref="JSStreamReference" /> that has not been disposed, with a runtime that answers
    ///     every call the reference makes back into JavaScript and counts them. The only call a stream reference
    ///     makes is the release of itself, so the count is the number of times its owner released it.
    /// </summary>
    public static CountingStream CreateCounting(string payload)
    {
        byte[] bytes = Encoding.UTF8.GetBytes(payload);
        CountingJSRuntime runtime = new(bytes);
        var reference = (JSStreamReference)Activator.CreateInstance(typeof(JSStreamReference),
            BindingFlags.Instance | BindingFlags.NonPublic, binder: null,
            args: [runtime, 1L, (long)bytes.Length], culture: null)!;

        return new CountingStream(reference, runtime);
    }

    /// <summary>
    ///     A stream reference and the count of releases it received.
    /// </summary>
    public sealed record CountingStream(JSStreamReference Reference, CountingJSRuntime Runtime)
    {
        public int ReleaseCount => Runtime.ReleaseCount;
    }

    public sealed class CountingJSRuntime(byte[] payload) : JSRuntime
    {
        public int ReleaseCount => _releaseCount;

        protected override void BeginInvokeJS(long taskId, string identifier, string? argsJson,
            JSCallResultType resultType, long targetInstanceId)
        {
            Interlocked.Increment(ref _releaseCount);

            // complete the pending call, as the browser would: [taskId, succeeded, result]
            DotNetDispatcher.EndInvokeJS(this, $"[{taskId},true,null]");
        }

        protected override void EndInvokeDotNet(DotNetInvocationInfo invocationInfo,
            in DotNetInvocationResult invocationResult)
        {
        }

        protected override Task<Stream> ReadJSDataAsStreamAsync(IJSStreamReference jsStreamReference,
            long totalLength, CancellationToken cancellationToken = default)
        {
            return Task.FromResult<Stream>(new MemoryStream(payload, writable: false));
        }

        private int _releaseCount;
    }

    private sealed class PayloadJSRuntime(byte[] payload) : JSRuntime
    {
        protected override void BeginInvokeJS(long taskId, string identifier, string? argsJson,
            JSCallResultType resultType, long targetInstanceId)
        {
        }

        protected override void EndInvokeDotNet(DotNetInvocationInfo invocationInfo,
            in DotNetInvocationResult invocationResult)
        {
        }

        protected override Task<Stream> ReadJSDataAsStreamAsync(IJSStreamReference jsStreamReference,
            long totalLength, CancellationToken cancellationToken = default)
        {
            return Task.FromResult<Stream>(new MemoryStream(payload, writable: false));
        }
    }
}
