using System.Text.Json;
using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Serialization;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A layer view payload whose declared C# class is abstract used to deserialize to null: the converter
///     handed the abstract type to System.Text.Json, which routed it back through the type's own
///     MultiTypeConverter, found no concrete subclass, and returned the payload's default. LayerView then
///     arrived null, and a consumer casting it to the declared type threw a NullReferenceException -
///     ProExtensionTests.TestCanGetSourceScaleFromImageryTileLayerView failed exactly that way. These pin the
///     converter's behaviour, so the payload survives whether or not the C# class is instantiable.
/// </summary>
[TestClass]
public sealed class LayerViewConverterTests
{
    [TestMethod]
    public void ImageryTileLayerViewPayloadNeverDeserializesToNull()
    {
        const string json = """
                            {
                              "type": "imagery-tile",
                              "uid": "abc",
                              "suspended": false,
                              "updating": true,
                              "visibleAtCurrentScale": true,
                              "layerId": "11111111-1111-1111-1111-111111111111"
                            }
                            """;

        LayerView? layerView = JsonSerializer.Deserialize<LayerView>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(layerView);
        Assert.AreEqual(LayerType.ImageryTile, layerView.Type);
    }

    [TestMethod]
    public void UnrecognizedLayerTypeFallsBackToTheUnclassifiedMirror()
    {
        const string json = """
                            {
                              "type": "not-a-real-layer-type",
                              "suspended": true
                            }
                            """;

        LayerView? layerView = JsonSerializer.Deserialize<LayerView>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(layerView);
        Assert.AreEqual(LayerType.Unknown, layerView.Type);
        Assert.IsTrue(layerView.Suspended);
    }

    [TestMethod]
    public void PayloadWithoutALayerTypeStaysNull()
    {
        // A payload that names no layer type is not a layer view; returning null here is the pre-existing
        // contract and stays, so a consumer's null check keeps working.
        const string json = """
                            {
                              "suspended": false
                            }
                            """;

        LayerView? layerView = JsonSerializer.Deserialize<LayerView>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNull(layerView);
    }
}
