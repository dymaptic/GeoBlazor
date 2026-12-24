using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using System.Runtime.CompilerServices;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the per-runtime JSON serializer options cache used when a streamed JSON result is deserialized.
///     The cache is process-wide, so it must not be the thing that keeps a Blazor Server circuit's
///     <see cref="IJSRuntime" /> alive after the circuit goes away.
/// </summary>
[TestClass]
public class JSStreamReferenceOptionsCacheTests
{
    [TestMethod]
    public void OptionsAreReusedForTheSameRuntime()
    {
        TestJSRuntime runtime = new();

        JsonSerializerOptions first = IJSStreamReferenceExtensions.GetJsonSerializerOptionsForRuntime(runtime);
        JsonSerializerOptions second = IJSStreamReferenceExtensions.GetJsonSerializerOptionsForRuntime(runtime);

        Assert.AreSame(first, second,
            "The options built for one runtime should be reused, not rebuilt on every streamed read.");
    }

    [TestMethod]
    public void CachedOptionsDoNotRetainTheirRuntime()
    {
        WeakReference runtimeReference = CacheOptionsForAnUnreachableRuntime();

        Assert.IsTrue(IsCollected(runtimeReference),
            "The static JSON options cache held a strong reference to an IJSRuntime after the last reference to " +
            "it was dropped, which pins the Blazor Server circuit that owns it.");
    }

    [MethodImpl(MethodImplOptions.NoInlining)]
    private static WeakReference CacheOptionsForAnUnreachableRuntime()
    {
        // The runtime and the options it produced are both unreachable once this returns.
        TestJSRuntime runtime = new();

        Assert.IsNotNull(IJSStreamReferenceExtensions.GetJsonSerializerOptionsForRuntime(runtime));

        return new WeakReference(runtime);
    }

    private static bool IsCollected(WeakReference reference)
    {
        for (int attempts = 0; attempts < 10 && reference.IsAlive; attempts++)
        {
            GC.Collect(2, GCCollectionMode.Forced, blocking: true);
            GC.WaitForPendingFinalizers();
        }

        return !reference.IsAlive;
    }

    private sealed class TestJSRuntime : IJSRuntime
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            throw new NotSupportedException();
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            throw new NotSupportedException();
        }
    }
}