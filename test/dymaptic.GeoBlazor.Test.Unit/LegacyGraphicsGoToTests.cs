using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public sealed class LegacyGraphicsGoToTests
{
    [TestMethod]
    public async Task MapViewMaterializesTheLegacySequenceOnce()
    {
        var view = new MapView();
        int enumerations = 0;
        IEnumerable<Graphic> Graphics()
        {
            enumerations++;
            yield return new Graphic();
            yield return new Graphic();
        }

#pragma warning disable CS0618 // Exercise the V4 signature and its named argument.
        await view.GoTo(graphics: Graphics());
        await view.GoTo(graphics: null);
#pragma warning restore CS0618

        Assert.AreEqual(1, enumerations);
    }

    [TestMethod]
    public async Task SceneViewMaterializesTheLegacySequenceOnce()
    {
        var view = new SceneView();
        int enumerations = 0;
        IEnumerable<Graphic> Graphics()
        {
            enumerations++;
            yield return new Graphic();
            yield return new Graphic();
        }

#pragma warning disable CS0618 // Exercise the V4 signature and its named argument.
        await view.GoTo(graphics: Graphics());
        await view.GoTo(graphics: null);
#pragma warning restore CS0618

        Assert.AreEqual(1, enumerations);
    }

    [TestMethod]
    public async Task CurrentArrayAndListCallsStillSelectNonObsoleteOverloads()
    {
        Graphic[] graphics = [new Graphic()];
        IReadOnlyList<Graphic> list = graphics;
        var mapView = new MapView();
        var sceneView = new SceneView();

        // CS0618 remains enabled: selecting the compatibility overload fails compilation.
        await mapView.GoTo(graphics);
        await mapView.GoTo(target: list);
        await sceneView.GoTo(graphics);
        await sceneView.GoTo(target: list);
    }
}