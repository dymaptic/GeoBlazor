using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Model;
using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class AbortManagerTests
{
    [TestMethod]
    public async Task DisposeAbortController_CleansUpEachControllerForTheSameToken()
    {
        var jsModule = new TestJsModule();
        var manager = new AbortManager(jsModule);
        using var cancellationTokenSource = new CancellationTokenSource();

        await manager.CreateAbortSignal(cancellationTokenSource.Token);
        await manager.CreateAbortSignal(cancellationTokenSource.Token);

        await manager.DisposeAbortController(cancellationTokenSource.Token);
        await manager.DisposeAbortController(cancellationTokenSource.Token);
        cancellationTokenSource.Cancel();

        Assert.HasCount(2, jsModule.Controllers);
        Assert.IsTrue(jsModule.Controllers.All(controller => controller.Disposed));
        Assert.IsTrue(jsModule.Signals.All(signal => signal.Disposed));
        Assert.IsTrue(jsModule.Controllers.All(controller => controller.AbortCount == 0));
    }

    [TestMethod]
    public async Task DisposeAsync_AbortsAndCleansUpEveryOutstandingController()
    {
        var jsModule = new TestJsModule();
        var manager = new AbortManager(jsModule);
        using var firstTokenSource = new CancellationTokenSource();
        using var secondTokenSource = new CancellationTokenSource();

        await manager.CreateAbortSignal(firstTokenSource.Token);
        await manager.CreateAbortSignal(secondTokenSource.Token);

        await manager.DisposeAsync();

        Assert.IsTrue(manager.Disposed);
        Assert.IsTrue(jsModule.Controllers.All(controller => controller.Disposed));
        Assert.IsTrue(jsModule.Signals.All(signal => signal.Disposed));
        Assert.IsTrue(jsModule.Controllers.All(controller => controller.AbortCount == 1));
    }

    [TestMethod]
    public async Task DisposingAComponentReleasesItsAbortState()
    {
        var jsModule = new TestJsModule();
        var component = new TestMapComponent { AbortManager = new AbortManager(jsModule) };
        using var cancellationTokenSource = new CancellationTokenSource();

        await component.AbortManager.CreateAbortSignal(cancellationTokenSource.Token);
        Assert.AreEqual(2, jsModule.RetainedReferenceCount);

        await component.DisposeAsync();

        Assert.IsNull(component.AbortManager,
            "A disposed component must drop its AbortManager so nothing keeps its JS references alive.");
        Assert.IsTrue(jsModule.Controllers.All(controller => controller.Disposed));
        Assert.IsTrue(jsModule.Signals.All(signal => signal.Disposed));
        Assert.AreEqual(0, jsModule.RetainedReferenceCount,
            "Every abort controller and signal should be released once the component is disposed.");
    }

    private sealed class TestMapComponent : MapComponent;

    private sealed class TestJsModule : IJSObjectReference
    {
        public List<TestJsReference> Controllers { get; } = [];
        public List<TestJsReference> Signals { get; } = [];

        public int RetainedReferenceCount =>
            Controllers.Count(controller => !controller.Disposed) + Signals.Count(signal => !signal.Disposed);

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            return InvokeAsync<TValue>(identifier, CancellationToken.None, args);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken, object?[]? args)
        {
            if (identifier == "createAbortControllerAndSignal")
            {
                var controller = new TestJsReference();
                var signal = new TestJsReference();
                Controllers.Add(controller);
                Signals.Add(signal);

                return ValueTask.FromResult((TValue)(object)new AbortManagerResult(controller, signal));
            }

            return ValueTask.FromResult(default(TValue)!);
        }
    }

    private sealed class TestJsReference : IJSObjectReference
    {
        public int AbortCount { get; private set; }
        public bool Disposed { get; private set; }

        public ValueTask DisposeAsync()
        {
            Disposed = true;
            return ValueTask.CompletedTask;
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            return InvokeAsync<TValue>(identifier, CancellationToken.None, args);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken, object?[]? args)
        {
            if (identifier == "abort")
            {
                AbortCount++;
            }

            return ValueTask.FromResult(default(TValue)!);
        }
    }
}