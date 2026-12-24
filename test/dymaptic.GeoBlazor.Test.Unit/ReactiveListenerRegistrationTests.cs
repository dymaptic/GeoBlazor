using dymaptic.GeoBlazor.Components.Layers;
using Microsoft.JSInterop;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Pins the rule that one component holds one reactive listener per event name.
/// </summary>
/// <remarks>
///     <c>OnViewRendered</c> fires once per render settle, so a handler registered from it is registered
///     several times during a run. <c>MapComponent</c> keeps its listeners in a dictionary keyed by event
///     name, so a second registration for the same name has to replace the first one rather than leave the
///     earlier JavaScript listener running: an orphaned listener keeps its own <c>dotNetRef</c> and invokes
///     the same .NET handler, so the handler fired once per registration. The add-bookmark test in
///     <c>ReactiveUtilsTests</c> caught that as three invocations per click.
/// </remarks>
[TestClass]
public class ReactiveListenerRegistrationTests
{
    [TestMethod]
    public async Task ReRegisteringAReactiveListenerRemovesTheEarlierListener()
    {
        FakeJsModule module = new();
        GraphicsLayer layer = new() { CoreJsModule = module };

        await layer.AddReactiveListener<object>("bookmarks.after-add", _ => Task.CompletedTask);
        await layer.AddReactiveListener<object>("bookmarks.after-add", _ => Task.CompletedTask);

        Assert.HasCount(2, module.HandedOut, "Each registration should ask JavaScript for one listener.");
        Assert.AreEqual("remove", module.HandedOut[0].LastIdentifier,
            "The listener from the first registration must be removed when the same event is registered " +
            "again, or it keeps invoking the handler.");
        Assert.IsNull(module.HandedOut[1].LastIdentifier,
            "The replacement listener must stay registered.");
    }

    [TestMethod]
    public async Task RegisteringADifferentReactiveEventKeepsBothListeners()
    {
        FakeJsModule module = new();
        GraphicsLayer layer = new() { CoreJsModule = module };

        await layer.AddReactiveListener<object>("bookmarks.after-add", _ => Task.CompletedTask);
        await layer.AddReactiveListener<object>("bookmarks.before-add", _ => Task.CompletedTask);

        Assert.HasCount(2, module.HandedOut);
        Assert.IsNull(module.HandedOut[0].LastIdentifier);
        Assert.IsNull(module.HandedOut[1].LastIdentifier);
    }
}

/// <summary>
///     Stands in for the <c>geoBlazor.js</c> module reference: it hands out a fresh listener reference for
///     every <c>addReactiveListener</c> call and records what was done with each one.
/// </summary>
internal sealed class FakeJsModule : IJSObjectReference
{
    public List<FakeJsListener> HandedOut { get; } = [];

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
    {
        if (typeof(TValue) == typeof(IJSObjectReference))
        {
            FakeJsListener listener = new();
            HandedOut.Add(listener);

            return ValueTask.FromResult((TValue)(object)listener);
        }

        return ValueTask.FromResult(default(TValue)!);
    }

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
        object?[]? args)
    {
        return InvokeAsync<TValue>(identifier, args);
    }

    public ValueTask DisposeAsync()
    {
        return ValueTask.CompletedTask;
    }
}

internal sealed class FakeJsListener : IJSObjectReference
{
    public string? LastIdentifier { get; private set; }

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
    {
        LastIdentifier = identifier;

        return ValueTask.FromResult(default(TValue)!);
    }

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
        object?[]? args)
    {
        return InvokeAsync<TValue>(identifier, args);
    }

    public ValueTask DisposeAsync()
    {
        return ValueTask.CompletedTask;
    }
}
