using System.Text.Json;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Serialization;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A layer payload whose declared C# class is abstract used to deserialize to null. <c>LayerConverter</c>
///     handed <see cref="BaseTileLayer" /> to System.Text.Json, which routed the payload back through that type's
///     own <c>MultiTypeConverter</c>; the converter finds no concrete subclass of <see cref="BaseTileLayer" /> in
///     5.1.17, so it consumed the object and returned the payload's default. The whole <c>Layer</c> arrived null,
///     and every layer-level member of a user's custom <c>BaseTileLayer</c> subclass was lost with it.
/// </summary>
[TestClass]
public sealed class LayerConverterTests
{
    [TestMethod]
    public void BaseTileLayerPayloadNeverDeserializesToNull()
    {
        const string json = """
                            {
                              "type": "base-tile",
                              "id": "11111111-1111-1111-1111-111111111111",
                              "title": "custom tiles",
                              "visible": true
                            }
                            """;

        Layer? layer = JsonSerializer.Deserialize<Layer>(json, GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(layer);
        Assert.AreEqual(LayerType.Unknown, layer.Type);
        Assert.AreEqual("custom tiles", layer.Title);
        Assert.IsTrue(layer.Visible);
    }

    [TestMethod]
    public void ConcreteLayerTypeStillResolvesToItsOwnClass()
    {
        // The fallback must not swallow the arms whose target is instantiable.
        const string json = """
                            {
                              "type": "tile",
                              "title": "basemap tiles"
                            }
                            """;

        Layer? layer = JsonSerializer.Deserialize<Layer>(json, GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(layer);
        Assert.AreEqual(LayerType.Tile, layer.Type);
        Assert.AreEqual("basemap tiles", layer.Title);
    }
}
