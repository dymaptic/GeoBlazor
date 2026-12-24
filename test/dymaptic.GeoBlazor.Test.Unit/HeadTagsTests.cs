using Bunit;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Settings;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.JSInterop;
using NSubstitute;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Verifies that the view head tags preload the core JavaScript module at the same versioned URL
///     <see cref="JsModuleManager" /> imports, so the browser starts fetching the module before the runtime connects.
/// </summary>
[TestClass]
public sealed class HeadTagsTests : BunitContext
{
    [TestMethod]
    public async Task HeadTagsPreloadsTheCoreModuleAtTheVersionedImportUrl()
    {
        Services.AddSingleton(Substitute.For<IJSRuntime>());

        IRenderedComponent<IComponent> cut = Render(builder =>
        {
            builder.OpenComponent<HeadOutlet>(0);
            builder.CloseComponent();
            builder.OpenComponent<HeadTags>(1);
            builder.CloseComponent();
        });

        AngleSharp.Dom.IElement preload = cut.Find("link[rel='modulepreload']");
        var runtime = new FakeJsRuntime();
        var manager = new JsModuleManager();
        await manager.GetCoreJsModule(runtime, CancellationToken.None);

        Assert.AreEqual("import", runtime.LastIdentifier);
        Assert.AreEqual(JsModuleManager.CoreModuleUrl, runtime.LastArgs![0]);
        Assert.AreEqual(runtime.LastArgs[0], preload.GetAttribute("href"));
    }
}
