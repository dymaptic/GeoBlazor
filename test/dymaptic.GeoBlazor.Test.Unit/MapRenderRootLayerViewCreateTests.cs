using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <see cref="MapRenderRoot.OnJsViewLayerViewCreate" /> keeps running while ArcGIS raises layer view events.
///     A re-render or disposal cancels the view's token under an event already in flight; that event is stale
///     and must end quietly instead of reaching the browser as an unhandled JS-interop exception. The rule is
///     token identity: a cancellation carrying any other token, or no token at all, belongs to the consumer's own
///     work, so it always surfaces.
/// </summary>
[TestClass]
public class MapRenderRootLayerViewCreateTests
{
    [TestMethod]
    public async Task AReRenderDuringTheEventEndsItQuietlyWithoutAddingTheStaleLayer()
    {
        (MapView view, Map map) = await CreateView();
        view.CoreJsModule = new GetJsComponentModule(async token =>
        {
            // what RenderView does when a widget or layer arrives after the first render
            await view.CancellationTokenSource.CancelAsync();
            view.CancellationTokenSource = new CancellationTokenSource();

            throw new TaskCanceledException(null, null, token);
        });

        await view.OnJsViewLayerViewCreate(BasemapLayerEvent());

        Assert.IsTrue(map.Basemap!.BaseLayers is null or { Count: 0 },
            "a stale event must not add a layer the re-render already cleared");
    }

    [TestMethod]
    public async Task ACancellationThatIsNotTheViewsStillSurfaces()
    {
        (MapView view, _) = await CreateView();
        view.CoreJsModule = new GetJsComponentModule(_ => throw new TaskCanceledException());

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.OnJsViewLayerViewCreate(BasemapLayerEvent()));
    }

    [TestMethod]
    public async Task AConsumerCancellationStillSurfacesWhileAReRenderIsCancellingTheView()
    {
        (MapView view, _) = await CreateView();
        using var consumerTimeout = new CancellationTokenSource();
        await consumerTimeout.CancelAsync();

        view.CoreJsModule = new GetJsComponentModule(async _ =>
        {
            // the re-render lands first, so the event is already stale when the consumer's own token cancels
            await view.CancellationTokenSource.CancelAsync();
            view.CancellationTokenSource = new CancellationTokenSource();

            throw new TaskCanceledException(null, null, consumerTimeout.Token);
        });

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.OnJsViewLayerViewCreate(BasemapLayerEvent()));
    }

    [TestMethod]
    public async Task AConsumerCancellationDuringAReRenderStillSurfaces()
    {
        (MapView view, _) = await CreateView();
        view.CoreJsModule = new GetJsComponentModule(_ => Task.CompletedTask);

        view.OnViewLayerviewCreateFunction = async _ =>
        {
            // the consumer's own work rebuilds the imported layers, so the event is stale while it runs
            await view.CancellationTokenSource.CancelAsync();
            view.CancellationTokenSource = new CancellationTokenSource();

            // a token-less cancellation reports work that stopped without naming a token. It did not come
            // from this event's view, so it must not be mistaken for the re-render and swallowed.
            throw new TaskCanceledException();
        };

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.OnJsViewLayerViewCreate(BasemapLayerEvent()));
    }

    [TestMethod]
    public async Task ATokenLessInteropCancellationDuringAReRenderEndsQuietly()
    {
        (MapView view, Map map) = await CreateView();
        view.CoreJsModule = new GetJsComponentModule(async _ =>
        {
            await view.CancellationTokenSource.CancelAsync();
            view.CancellationTokenSource = new CancellationTokenSource();

            // an abandoned JS interop call reports that it stopped without naming the view's token
            throw new TaskCanceledException();
        });

        await view.OnJsViewLayerViewCreate(BasemapLayerEvent());

        Assert.IsTrue(map.Basemap!.BaseLayers is null or { Count: 0 },
            "a stale event must not add a layer the re-render already cleared");
    }

    [TestMethod]
    public async Task WithoutACancellationTheBasemapLayerIsStillAdded()
    {
        (MapView view, Map map) = await CreateView();
        view.CoreJsModule = new GetJsComponentModule(_ => Task.CompletedTask);

        await view.OnJsViewLayerViewCreate(BasemapLayerEvent());

        IReadOnlyList<Layer> baseLayers = map.Basemap!.BaseLayers!;
        Assert.HasCount(1, baseLayers);
        Assert.IsTrue(baseLayers[0].Imported);
    }

    [TestMethod]
    public async Task AReRenderBetweenTheWiringAndTheDispatchKeepsTheConsumerCallbackFromRunning()
    {
        (MapView view, Map map) = await CreateView();
        var wiring = new TaskCompletionSource();
        bool consumerRan = false;

        view.OnViewLayerviewCreateFunction = _ =>
        {
            consumerRan = true;

            return Task.CompletedTask;
        };

        // the last await of the wiring, held open so the test decides when it resumes
        view.CoreJsModule = new GetJsComponentModule(_ => wiring.Task);

        // A renderer runs the continuation of a completed interop call as its own queued work item, so anything it
        // has already queued - a re-render, for example - runs first. This context holds the same queue and lets
        // the test choose that order.
        var rendererContext = new QueuedSynchronizationContext();
        SynchronizationContext? priorContext = SynchronizationContext.Current;
        SynchronizationContext.SetSynchronizationContext(rendererContext);
        Task handled;

        try
        {
            handled = view.OnJsViewLayerViewCreate(BasemapLayerEvent());

            // the completion arrives off the renderer thread, so its continuation is queued rather than run inline
            SynchronizationContext.SetSynchronizationContext(null);
            wiring.SetResult();

            while (map.Basemap!.BaseLayers is null or { Count: 0 })
            {
                Assert.IsTrue(rendererContext.RunNext(),
                    "the wiring should run to the point where it adds the layer");
            }

            // the wiring has returned and its continuation is still queued: the re-render now lands in that window
            view.CancellationTokenSource.Cancel();
            rendererContext.RunAll();

            Assert.IsTrue(handled.IsCompleted, "the dispatch decision should have run as soon as it was queued");
        }
        finally
        {
            SynchronizationContext.SetSynchronizationContext(priorContext);
        }

        await handled;

        Assert.IsFalse(consumerRan,
            "an event that goes stale between the wiring and the dispatch must not reach a consumer");
    }

    [TestMethod]
    public async Task AConsumerCancellationOnAnotherTokenStillSurfaces()
    {
        (MapView view, _) = await CreateView();
        using var consumerTimeout = new CancellationTokenSource();
        await consumerTimeout.CancelAsync();

        view.CoreJsModule = new GetJsComponentModule(_ => Task.CompletedTask);
        view.OnViewLayerviewCreateFunction = _ =>
            throw new TaskCanceledException(null, null, consumerTimeout.Token);

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.OnJsViewLayerViewCreate(BasemapLayerEvent()));
    }

    [TestMethod]
    public async Task AConsumerCancellationCarryingTheViewsOwnTokenEndsQuietly()
    {
        (MapView view, _) = await CreateView();
        view.CoreJsModule = new GetJsComponentModule(_ => Task.CompletedTask);
        CancellationToken viewToken = view.CancellationTokenSource.Token;

        view.OnViewLayerviewCreateFunction = async _ =>
        {
            // the re-render cancels the view's token under work the consumer started on it, so the cancellation
            // that follows carries the view's token rather than one of the consumer's own
            await view.CancellationTokenSource.CancelAsync();

            throw new TaskCanceledException(null, null, viewToken);
        };

        // the view's own cancellation is the staleness rule, so the handler must not throw
        await view.OnJsViewLayerViewCreate(BasemapLayerEvent());
    }

    private static async Task<(MapView View, Map Map)> CreateView()
    {
        var view = new MapView();
        var map = new Map { View = view, Basemap = new Basemap() };
        await view.RegisterChildComponent(map);

        return (view, map);
    }

    // a basemap layer GeoBlazor did not declare, so the handler asks JavaScript for its component reference
    private static JsEventArgument BasemapLayerEvent() =>
        new($$"""
              {
                "layer": { "type": "tile", "id": "{{Guid.NewGuid()}}" },
                "layerView": null,
                "isBasemapLayer": true,
                "isReferenceLayer": false
              }
              """, null);

    /// <summary>
    ///     Stands in for the Blazor renderer's synchronization context, which posts the continuation of a completed
    ///     await to a queue it drains in its own order. The test holds the same queue, so it can run a queued
    ///     re-render ahead of the continuation it followed.
    /// </summary>
    /// <remarks>
    ///     A posted callback runs on a thread that does not have the posting context installed, which is what keeps
    ///     the next completion a separate work item instead of letting the whole chain collapse into one.
    /// </remarks>
    private sealed class QueuedSynchronizationContext : SynchronizationContext
    {
        private readonly Queue<(SendOrPostCallback Callback, object? State)> _queue = new();

        public override void Post(SendOrPostCallback d, object? state)
        {
            _queue.Enqueue((d, state));
        }

        public bool RunNext()
        {
            if (_queue.Count == 0) return false;

            (SendOrPostCallback callback, object? state) = _queue.Dequeue();
            SynchronizationContext? current = Current;
            SetSynchronizationContext(null);

            try
            {
                callback(state);
            }
            finally
            {
                SetSynchronizationContext(current);
            }

            return true;
        }

        public void RunAll()
        {
            while (RunNext())
            {
            }
        }
    }

    /// <summary>
    ///     Stands in for the core JS module: <c>getJsComponent</c> runs <paramref name="onGetJsComponent" />,
    ///     which receives the token the handler passed.
    /// </summary>
    private sealed class GetJsComponentModule(Func<CancellationToken, Task> onGetJsComponent) : IJSObjectReference
    {
        public ValueTask DisposeAsync() => ValueTask.CompletedTask;

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            InvokeAsync<TValue>(identifier, CancellationToken.None, args);

        public async ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            if (identifier == "getJsComponent")
            {
                await onGetJsComponent(cancellationToken);
            }

            return default!;
        }
    }
}
