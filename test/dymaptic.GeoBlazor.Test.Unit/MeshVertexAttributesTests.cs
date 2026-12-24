using dymaptic.GeoBlazor.Components;
using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class MeshVertexAttributesTests
{
    [TestMethod]
    public async Task GetColorDisposesJSStreamReference()
    {
        byte[] expected = [1, 2, 3, 4];
        TrackingJSStreamReference streamReference = new(expected);
        StreamReturningJSObjectReference jsObjectReference = new(streamReference);
        MeshVertexAttributes vertexAttributes = new()
        {
            CoreJsModule = jsObjectReference,
            JsComponentReference = jsObjectReference
        };

        byte[]? result = await vertexAttributes.GetColor();

        CollectionAssert.AreEqual(expected, result);
        Assert.AreEqual(1, streamReference.DisposeCount);
    }

    private sealed class StreamReturningJSObjectReference(IJSStreamReference streamReference) : IJSObjectReference
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            return ValueTask.FromResult((TValue)(object)streamReference);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            return ValueTask.FromResult((TValue)(object)streamReference);
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }
    }

    private sealed class TrackingJSStreamReference(byte[] value) : IJSStreamReference
    {
        public long Length => value.Length;

        public int DisposeCount { get; private set; }

        public ValueTask<Stream> OpenReadStreamAsync(long maxAllowedSize = 512_000,
            CancellationToken cancellationToken = default)
        {
            return ValueTask.FromResult<Stream>(new MemoryStream(value));
        }

        public ValueTask DisposeAsync()
        {
            DisposeCount++;

            return ValueTask.CompletedTask;
        }
    }
}