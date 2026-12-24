using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Model;
using Microsoft.JSInterop;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Leaving a page while its map is building cancels the build on purpose. <see cref="MapRenderRoot" />'s
///     <c>BuildView</c> used to write that expected cancellation to <see cref="Console.Error" /> at error level,
///     which made real build failures harder to spot. These tests pin the error log to real failures only.
/// </summary>
[TestClass]
[DoNotParallelize]
public sealed class MapRenderRootBuildCancellationLogTests
{
    [TestInitialize]
    public async Task CaptureConsoleError()
    {
        await ProcessWideSettingsGate.EnterAsync(nameof(MapRenderRootBuildCancellationLogTests));
        _originalError = Console.Error;
        _errorOutput = new StringWriter();
        Console.SetError(_errorOutput);
    }

    [TestCleanup]
    public void RestoreConsoleError()
    {
        Console.SetError(_originalError!);
        ProcessWideSettingsGate.Exit();
    }

    [TestMethod]
    public async Task ACancellationDuringDisposalLogsNoError()
    {
        var view = new BuildableMapView();
        UseBuildModule(view, async (token, _) =>
        {
            await view.DisposeAsync();
            await Task.Delay(Timeout.Infinite, token);
        });

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.Build());

        Assert.AreEqual(string.Empty, _errorOutput!.ToString(),
            "disposal cancels the build on purpose, so it must not write an error entry");
    }

    [TestMethod]
    public async Task ACancellationOfTheViewsTokenLogsNoError()
    {
        var view = new BuildableMapView();
        UseBuildModule(view, async (token, _) =>
        {
            await view.CancellationTokenSource.CancelAsync();
            await Task.Delay(Timeout.Infinite, token);
        });

        await Assert.ThrowsAsync<TaskCanceledException>(() => view.Build());

        Assert.AreEqual(string.Empty, _errorOutput!.ToString(),
            "a cancellation raised on the view's own token ends quietly");
    }

    [TestMethod]
    public async Task ADisconnectedCircuitLogsNoError()
    {
        var view = new BuildableMapView
        {
            OnExceptionHandler = _ => Task.FromResult(true)
        };
        UseBuildModule(view, (_, _) => throw new JSDisconnectedException("The JS interop is disconnected."));

        await view.Build();

        Assert.AreEqual(string.Empty, _errorOutput!.ToString(),
            "a circuit that went away with the page is an expected build stop");
    }

    [TestMethod]
    public async Task ARealExceptionStillLogsAnError()
    {
        var view = new BuildableMapView
        {
            OnExceptionHandler = _ => Task.FromResult(true)
        };
        UseBuildModule(view, (_, _) => throw new JSException("the map element is missing"));

        await view.Build();

        string error = _errorOutput!.ToString();
        Assert.Contains("Error building map view", error, "a real build failure must keep its error entry");
        Assert.Contains("the map element is missing", error);
    }

    private static void UseBuildModule(BuildableMapView view, Func<CancellationToken, long, Task> onBuildView)
    {
        var module = new BuildViewModule(onBuildView);
        view.CoreJsModule = module;
        view.AbortManager = new AbortManager(module);
    }

    private StringWriter? _errorOutput;
    private TextWriter? _originalError;

    private sealed class BuildableMapView : MapView
    {
        public Task Build() => BuildView();
    }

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
