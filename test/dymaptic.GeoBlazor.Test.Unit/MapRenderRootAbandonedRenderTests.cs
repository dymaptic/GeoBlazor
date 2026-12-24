using Bunit;
using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Settings;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.JSInterop;
using NSubstitute;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Leaving a page while its map loads disposes the view, and often its <see cref="Map" /> child first, while the
///     render is waiting on <c>setTheme</c>. The render used to carry on into <c>EnsureBasemap</c>, which dereferenced
///     the missing Map, and the <see cref="NullReferenceException" /> that escaped <c>OnAfterRenderAsync</c> ended the
///     Blazor Server circuit. The fake core module disposes the view or its Map at exactly that await.
/// </summary>
[TestClass]
public sealed class MapRenderRootAbandonedRenderTests : BunitContext
{
    [TestMethod]
    public async Task ARenderWhoseMapIsDisposedDuringSetThemeStopsWithoutBuilding()
    {
        (RenderableMapView view, Map map, CoreModule module) = await CreateView();
        // what the Map's disposal does to its view; the test Map never went through Blazor's own registration, so
        // its DisposeAsync would not reach this step
        module.OnSetTheme = () => view.UnregisterChildComponent(map);

        await view.RenderInDispatcher(this);

        Assert.IsNull(view.Map, "the Map unregistered from its view");
        Assert.DoesNotContain("buildView", module.Calls, "a render whose Map is gone must not build a view");
    }

    [TestMethod]
    public async Task ARenderWhoseViewIsDisposedDuringSetThemeStopsWithoutBuilding()
    {
        (RenderableMapView view, _, CoreModule module) = await CreateView();
        module.OnSetTheme = () => view.DisposeAsync().AsTask();

        await view.RenderInDispatcher(this);

        Assert.DoesNotContain("buildView", module.Calls, "a render whose view is being disposed must not build");
    }

    [TestMethod]
    public async Task ARenderThatKeepsItsViewAndMapStillBuilds()
    {
        (RenderableMapView view, _, CoreModule module) = await CreateView();

        await view.RenderInDispatcher(this);

        // the positive control: without it, the two tests above would pass on a fake that can never reach buildView
        Assert.Contains("buildView", module.Calls);
    }

    private async Task<(RenderableMapView View, Map Map, CoreModule Module)> CreateView()
    {
        JSInterop.Mode = JSRuntimeMode.Loose;
        var configuration = new ConfigurationBuilder().Build();
        var jsModuleManager = new JsModuleManager();
        Services.AddSingleton<IConfiguration>(configuration);
        Services.AddSingleton(Substitute.For<IAppValidator>());
        Services.AddSingleton(jsModuleManager);
        Services.AddSingleton(new AuthenticationManager(JSInterop.JSRuntime, jsModuleManager, configuration));

        // rendering attaches the view to a renderer, which RenderView needs for its dispatcher
        IRenderedComponent<RenderableMapView> cut = Render<RenderableMapView>();
        RenderableMapView view = cut.Instance;
        var map = new Map { View = view };

        // registering the Map starts a render of its own; hold it off so the test runs the one render it observes
        view.HoldRendering();
        await cut.InvokeAsync(() => view.RegisterChildComponent(map));

        var module = new CoreModule();
        view.PrepareToRender(module);

        return (view, map, module);
    }

    public sealed class RenderableMapView : MapView
    {
        public void HoldRendering() => Rendering = true;

        public void PrepareToRender(IJSObjectReference coreModule)
        {
            CoreJsModule = coreModule;
            AbortManager = new AbortManager(coreModule);
            AuthenticationInitialized = true;
            Rendering = false;
            NeedsRender = true;
        }

        public Task RenderInDispatcher(BunitContext context) =>
            context.Renderer.Dispatcher.InvokeAsync(() => RenderView());
    }

    /// <summary>
    ///     Stands in for the core JS module and records every call. <see cref="OnSetTheme" /> runs inside the render's
    ///     <c>setTheme</c> await, the window a navigation away lands in.
    /// </summary>
    private sealed class CoreModule : IJSObjectReference
    {
        public Func<Task>? OnSetTheme { get; set; }

        public List<string> Calls { get; } = [];

        public ValueTask DisposeAsync() => ValueTask.CompletedTask;

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            InvokeAsync<TValue>(identifier, CancellationToken.None, args);

        public async ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            Calls.Add(identifier);

            switch (identifier)
            {
                case "setTheme" when OnSetTheme is not null:
                    await OnSetTheme();

                    break;
                case "createAbortControllerAndSignal":
                    return (TValue)(object)new AbortManagerResult(this, this);
            }

            return default!;
        }
    }
}
