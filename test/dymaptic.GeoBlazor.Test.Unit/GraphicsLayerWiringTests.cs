using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Symbols;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A graphic added from code has to be wired to the JavaScript context the way a graphic that arrives through
///     markup is, or none of its own members can ever reach ArcGIS.
/// </summary>
/// <remarks>
///     <c>MapComponent</c> gives a child its <c>CoreJsModule</c> by walking the parameter graph
///     (<see cref="MapComponent.UpdateGeoBlazorReferences" />). A graphic passed to <c>GraphicsLayer.Add</c> is not
///     part of a render tree, so nothing walked it: the graphic and everything hanging off it, its
///     <c>CIMSymbol</c> included, had no module. Every generated mutator opens with
///     <c>if (CoreJsModule is null) return;</c>, so a <c>SetData</c> on such a symbol returned without ever reaching
///     JavaScript while the symbol itself was registered and drawn, which is what made
///     <c>CIMSymbolTests.TestSetDataOnAGraphicsCimSymbolReachesTheLiveSymbol</c> fail with the color unchanged.
/// </remarks>
[TestClass]
public class GraphicsLayerWiringTests
{
    [TestMethod]
    public async Task AProgrammaticallyAddedGraphicAndItsSymbolReachTheJavaScriptContext()
    {
        FakeJsModule module = new();
        GraphicsLayer layer = new() { CoreJsModule = module };
        CIMSymbol symbol = new(data: new CIMSymbolReference(symbol: new CIMLineSymbol(symbolLayers:
        [
            new CIMSolidStroke(color: [0, 112, 255, 255], width: 4)
        ])));
        Graphic graphic = new(null, symbol);

        await layer.Add(graphic);

        Assert.AreSame(module, graphic.CoreJsModule,
            "A graphic added from code needs the layer's module, or its own generated mutators return immediately.");
        Assert.AreSame(module, symbol.CoreJsModule,
            "CIMSymbol.SetData returns at its own null check when the symbol has no module, so the live symbol "
            + "keeps drawing the payload it was built with.");
        Assert.AreSame(layer, symbol.Layer, "The symbol must know the layer it is drawn on.");
        Assert.AreSame(graphic, symbol.Parent, "The symbol's parent is the graphic that carries it.");
    }
}
