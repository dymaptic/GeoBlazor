using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Components.Symbols;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A graphic the Sketch widget draws lands on the layer in JavaScript only, so the layer's C# graphics
///     collection is fed by JavaScript callbacks and has to survive being told the same graphic twice: an update
///     reports the graphic again with its new shape, and an add that kept the first instance would leave the old
///     geometry and symbol behind.
/// </summary>
/// <remarks>
///     Regression coverage for a layer whose
///     <see cref="GraphicsLayer.Graphics" /> stayed empty after a sketch. The JavaScript-to-C# transport and the
///     Sketch event wiring are covered by the browser tests in
///     <c>SketchGraphicsSyncTests</c>; these cover the collection rules that transport feeds.
/// </remarks>
[TestClass]
public class GraphicsLayerJavaScriptSyncTests
{
    [TestMethod]
    public void RegisteringAGraphicPutsItInGraphicsAndWiresItToTheLayer()
    {
        GraphicsLayer layer = new();
        Graphic graphic = new();

        layer.RegisterExistingGraphicsFromJavaScript([graphic]);

        Assert.HasCount(1, layer.Graphics, "A graphic reported from JavaScript must appear in Graphics.");
        Assert.AreSame(graphic, layer.Graphics.First(), "Graphics must hold the reported instance.");
        Assert.AreSame(layer, graphic.Layer, "The graphic's layer is the GraphicsLayer that holds it.");
        Assert.AreEqual(layer.Id, graphic.LayerId, "The graphic must carry the layer's GeoBlazor id.");
    }

    [TestMethod]
    public void RegisteringTheSameGraphicAgainRefreshesTheInstanceTheAppHolds()
    {
        GraphicsLayer layer = new();
        Graphic drawn = new(symbol: new SimpleFillSymbol(color: [255, 0, 0, 0.25]));
        layer.RegisterExistingGraphicsFromJavaScript([drawn]);

#pragma warning disable BL0005
        Graphic reshaped = new(symbol: new SimpleFillSymbol(color: [0, 0, 255, 0.25])) { Id = drawn.Id };
#pragma warning restore BL0005
        layer.RegisterExistingGraphicsFromJavaScript([reshaped]);

        Assert.HasCount(1, layer.Graphics,
            "A refreshed graphic must update its entry, not add a second one under the same id.");
        Assert.AreSame(drawn, layer.Graphics.First(),
            "Graphics must keep the instance the application holds; replacing it would hand out a copy that has "
            + "neither the app's state nor interop wiring.");
        Assert.AreSame(reshaped.Symbol, drawn.Symbol, "The instance must take the symbol JavaScript reported.");
    }

    [TestMethod]
    public void ARefreshKeepsStateJavaScriptNeverReportsOnACSharpAddedGraphic()
    {
        GraphicsLayer layer = new();
        PopupTemplate popupTemplate = new(title: "App-owned template");
        Graphic added = new(popupTemplate: popupTemplate);
        layer.RegisterExistingGraphicsFromJavaScript([added]);

#pragma warning disable BL0005
        Graphic readBack = new(visible: false) { Id = added.Id };
#pragma warning restore BL0005
        layer.RegisterExistingGraphicsFromJavaScript([readBack]);

        Graphic held = layer.Graphics.First();
        Assert.AreSame(added, held,
            "A readback must refresh the C#-added graphic in place, or its handler state and rendered component "
            + "instance are silently dropped from Graphics.");
        Assert.AreSame(popupTemplate, held.PopupTemplate,
            "A JavaScript readback carries no popup template, so refreshing must not clear the one the app set.");
        Assert.IsFalse(held.Visible, "The instance must still take the values the readback does carry.");
    }

    [TestMethod]
    public void RetainingOnlyPresentGraphicsDropsEntriesJavaScriptNoLongerHolds()
    {
        GraphicsLayer layer = new();
        Graphic kept = new();
        Graphic undone = new();
        layer.RegisterExistingGraphicsFromJavaScript([kept, undone]);

        layer.RetainOnlyExistingGraphicsFromJavaScript([kept.Id.ToString()]);

        Assert.HasCount(1, layer.Graphics,
            "An undo that took a graphic off the layer must drop it from Graphics too.");
        Assert.AreSame(kept, layer.Graphics.First(), "A reconciliation must leave the graphics that are present.");
        Assert.IsEmpty(layer.Graphics.Where(g => g.Id == undone.Id),
            "The graphic JavaScript no longer holds must be gone.");
    }

    [TestMethod]
    public async Task RemoveDropsTheGraphicFromCSharpGraphics()
    {
        GraphicsLayer layer = new();
        Graphic graphic = new();
        layer.RegisterExistingGraphicsFromJavaScript([graphic]);

        await layer.Remove(graphic);

        Assert.IsEmpty(layer.Graphics,
            "Remove must drop the graphic from C# Graphics even when no JavaScript module is wired.");
    }

    [TestMethod]
    public void UnregisteringAGraphicRemovesItFromGraphics()
    {
        GraphicsLayer layer = new();
        Graphic kept = new();
        Graphic deleted = new();
        layer.RegisterExistingGraphicsFromJavaScript([kept, deleted]);

        layer.UnregisterExistingGraphicsFromJavaScript([deleted.Id.ToString()]);

        Assert.HasCount(1, layer.Graphics, "A graphic the sketch deleted must leave the layer's Graphics.");
        Assert.AreSame(kept, layer.Graphics.First(), "Removing one graphic must leave the others in place.");
    }

    [TestMethod]
    public void UnregisteringAnUnknownOrUnparseableIdChangesNothing()
    {
        GraphicsLayer layer = new();
        Graphic kept = new();
        layer.RegisterExistingGraphicsFromJavaScript([kept]);

        layer.UnregisterExistingGraphicsFromJavaScript([Guid.NewGuid().ToString(), "not-a-guid"]);

        Assert.HasCount(1, layer.Graphics,
            "A removal that names no graphic on the layer must not change the collection.");
    }
}