using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Components.Layers;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Pro #238 acceptance coverage: <see cref="Ground" /> is a Core <see cref="MapComponent" /> whose
///     <c>Layers</c> are Pro <see cref="ElevationLayer" /> children. <c>ElevationLayer</c> ships only in Pro,
///     so the Core unit project cannot reference it and this test lives here.
/// </summary>
[TestClass]
public sealed class GroundElevationLayerTests
{
    // Mirrors MapComponent.OnInitializedAsync: the generated registration runs first, and a child it
    // does not recognize falls back to the public RegisterChildComponent.
    private static async Task Register(MapComponent parent, MapComponent child)
    {
        if (!await Invoke(parent, "RegisterGeneratedChildComponent", child))
        {
            await parent.RegisterChildComponent(child);
        }
    }

    private static async Task Unregister(MapComponent parent, MapComponent child)
    {
        if (!await Invoke(parent, "UnregisterGeneratedChildComponent", child))
        {
            await parent.UnregisterChildComponent(child);
        }
    }

    private static async Task<bool> Invoke(MapComponent parent, string methodName, MapComponent child)
    {
        MethodInfo method = typeof(MapComponent).GetMethod(methodName,
            BindingFlags.NonPublic | BindingFlags.Instance)!;

        return await (ValueTask<bool>)method.Invoke(parent, [child])!;
    }

    [TestMethod]
    public void GroundIsAMapComponent()
    {
        Assert.IsInstanceOfType<MapComponent>(new Ground());
    }

    [TestMethod]
    public async Task ElevationLayerChildRegistersOnGround()
    {
        var ground = new Ground();
        var layer = new ElevationLayer(url: "https://example.com/elevation");

        await Register(ground, layer);

        Assert.IsNotNull(ground.Layers);
        Assert.HasCount(1, ground.Layers);
        Assert.AreSame(layer, ground.Layers[0]);
    }

    [TestMethod]
    public async Task RegisteringTheSameElevationLayerTwiceKeepsOneEntry()
    {
        var ground = new Ground();
        var layer = new ElevationLayer();

        await Register(ground, layer);
        await Register(ground, layer);

        Assert.HasCount(1, ground.Layers!);
    }

    [TestMethod]
    public async Task MultipleElevationLayersRegisterInOrder()
    {
        var ground = new Ground();
        var first = new ElevationLayer(url: "https://example.com/one");
        var second = new ElevationLayer(url: "https://example.com/two");

        await Register(ground, first);
        await Register(ground, second);

        CollectionAssert.AreEqual(new IElevationLayerUnion[] { first, second }, ground.Layers!.ToArray());
    }

    [TestMethod]
    public async Task ElevationLayerChildUnregistersFromGround()
    {
        var layer = new ElevationLayer();
        var ground = new Ground();
        await Register(ground, layer);

        await Unregister(ground, layer);

        Assert.IsEmpty(ground.Layers!);
    }

    [TestMethod]
    public async Task GroundRegistersAsChildOfMap()
    {
        var map = new Map();
        var ground = new Ground();

        await Register(map, ground);

        Assert.AreSame(ground, map.Ground);
    }

    [TestMethod]
    [DataRow("world-elevation", true, null)]
    [DataRow("world-topobathymetry", null, true)]
    public void StringConvertsToGroundWithMatchingFlag(string value, bool? worldElevation, bool? worldTopoBathymetry)
    {
        Ground ground = value;

        Assert.AreEqual(worldElevation, ground.WorldElevation);
        Assert.AreEqual(worldTopoBathymetry, ground.WorldTopoBathymetry);
    }

    [TestMethod]
    public void UnsupportedGroundStringThrows()
    {
        Assert.ThrowsExactly<NotSupportedException>(() =>
        {
            Ground _ = "not-a-ground";
        });
    }

    [TestMethod]
    public void LegacyGroundRecordIsGoneFromModelNamespace()
    {
        Type? legacy = typeof(MapComponent).Assembly.GetType("dymaptic.GeoBlazor.Model.Ground");

        Assert.IsNull(legacy);
    }
}
