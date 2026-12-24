using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Model;
using Microsoft.JSInterop;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <see cref="MapRenderRoot.MapRenderTimeoutInMilliseconds" /> times the build only until the view exists.
///     Layer loading after that can take longer than the timeout on a slow client, and canceling it
///     left the scene drawing in JavaScript while C# logged a failed build.
/// </summary>
[TestClass]
public class MapRenderRootBuildTimeoutTests
{
    // wide enough that a paused test thread cannot reach the deadline between arming it and the fake's inline callback
    private const int Timeout = 1000;

    [TestMethod]
    public async Task ABuildThatOutlastsTheTimeoutAfterTheViewIsInitializedCompletes()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, async (token, buildId) =>
        {
            await view.OnJsViewInitialized(buildId);

            // the layers load for longer than the timeout after the view exists
            await Task.Delay(Timeout * 3, token);
        });

        await view.Build();
    }

    [TestMethod]
    public async Task ABuildThatNeverInitializesTheViewStillTimesOut()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, (token, _) => Task.Delay(Timeout * 10, token));

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.Build());
    }

    [TestMethod]
    public async Task CancelingTheViewsSourceStillCancelsABuildAfterTheViewIsInitialized()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, async (token, buildId) =>
        {
            await view.OnJsViewInitialized(buildId);

            // only the timer stops: an explicit cancel of the same source still reaches the build
            await view.CancellationTokenSource.CancelAsync();
            await Task.Delay(Timeout * 3, token);
        });

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.Build());
    }

    [TestMethod]
    public async Task DisposingTheViewStillCancelsABuildAfterTheViewIsInitialized()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, async (token, buildId) =>
        {
            await view.OnJsViewInitialized(buildId);
            await view.DisposeAsync();
            await Task.Delay(Timeout * 3, token);
        });

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.Build());
    }

    [TestMethod]
    public async Task ABuildThatFailsBeforeTheViewIsInitializedLeavesNoTimerArmed()
    {
        var view = new BuildableMapView
        {
            MapRenderTimeoutInMilliseconds = Timeout,
            OnExceptionHandler = _ => Task.FromResult(true)
        };
        UseBuildModule(view, (_, _) => throw new JSException("the map element is missing"));
        CancellationToken buildToken = view.CancellationTokenSource.Token;

        await view.Build();
        await Task.Delay(Timeout * 2);

        // work that captured the build's token while it ran must not be canceled after the build has returned
        Assert.IsFalse(buildToken.IsCancellationRequested);
    }

    [TestMethod]
    public async Task AStaleViewInitializedCallbackDoesNotStopTheNewBuildsClock()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        long firstBuildId = 0;
        int buildCount = 0;
        var firstBuildStarted = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var releaseFirstBuild = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);
        var secondBuildStarted = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);

        UseBuildModule(view, async (token, buildId) =>
        {
            if (Interlocked.Increment(ref buildCount) == 1)
            {
                firstBuildId = buildId;
                firstBuildStarted.SetResult(true);
                await releaseFirstBuild.Task;

                return;
            }

            secondBuildStarted.SetResult(true);
            // Only the second build's armed timer can end this wait before its delay completes.
            await Task.Delay(Timeout * 2, token);
        });

        Task firstBuild = view.Build();
        await firstBuildStarted.Task;
        releaseFirstBuild.SetResult(true);
        await firstBuild;

        Task secondBuild = view.Build();
        await secondBuildStarted.Task;

        // A timeout landed between the first setupView's abort check and its invoke, and the new
        // build armed its timer before the stale callback arrived.
        Assert.IsFalse(await view.OnJsViewInitialized(firstBuildId));

        await Assert.ThrowsAsync<TaskCanceledException>(() => secondBuild);
    }

    [TestMethod]
    public async Task AStaleRetryCallbackDoesNotArmTheCurrentBuildsClock()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, async (token, buildId) =>
        {
            Assert.IsTrue(await view.OnJsViewInitialized(buildId));
            // The view exists, so the current build's clock is stopped; a stale retry must not re-arm it.
            Assert.IsFalse(await view.OnJsViewInitialized(buildId - 1, retry: true));
            await Task.Delay(Timeout * 2, token);
        });

        await view.Build();
    }

    [TestMethod]
    public async Task ARetryGetsItsOwnDeadline()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, async (token, buildId) =>
        {
            await view.OnJsViewInitialized(buildId);

            // the invalid-view retry starts after the first view stopped the clock
            Assert.IsTrue(await view.OnJsViewInitialized(buildId, retry: true));
            await Task.Delay(Timeout * 2, token);
        });

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.Build());
    }

    [TestMethod]
    public async Task ARetryThatOutlastsTheTimeoutAfterTheRetryViewIsInitializedCompletes()
    {
        var view = new BuildableMapView { MapRenderTimeoutInMilliseconds = Timeout };
        UseBuildModule(view, async (token, buildId) =>
        {
            await view.OnJsViewInitialized(buildId);
            await view.OnJsViewInitialized(buildId, retry: true);
            await view.OnJsViewInitialized(buildId);

            // the retry's new view stopped its own clock, so post-view loading may outlast the timeout
            await Task.Delay(Timeout * 3, token);
        });

        await view.Build();
    }

    private static void UseBuildModule(BuildableMapView view,
        Func<CancellationToken, long, Task> onBuildView)
    {
        var module = new BuildViewModule(onBuildView);
        view.CoreJsModule = module;
        view.AbortManager = new AbortManager(module);
    }

    private sealed class BuildableMapView : MapView
    {
        public Task Build() => BuildView();
    }

    /// <summary>
    ///     Stands in for the core JS module: <c>buildView</c> runs <paramref name="onBuildView" /> with the token
    ///     and build id the build passed, and the abort-signal calls return placeholder references.
    /// </summary>
    private sealed class BuildViewModule(Func<CancellationToken, long, Task> onBuildView) : IJSObjectReference
    {
        public ValueTask DisposeAsync() => ValueTask.CompletedTask;

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            InvokeAsync<TValue>(identifier, CancellationToken.None, args);

        public async ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            switch (identifier)
            {
                case "createAbortControllerAndSignal":
                    return (TValue)(object)new AbortManagerResult(this, this);
                case "buildView":
                    long buildId = (long)args![4]!;
                    await onBuildView(cancellationToken, buildId);

                    break;
            }

            return default!;
        }
    }
}
