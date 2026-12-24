using System.Text.Json;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Serialization;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     An unset <see cref="Layer.Opacity" /> must not reach ArcGIS. When it defaulted to 1, every layer declared in
///     markup sent <c>opacity: 1</c> and overrode the transparency its service or portal item defines, so a layer the
///     service draws at 57% opacity drew solid. Before that, a non-nullable <c>double</c> sent <c>opacity: 0</c> for a
///     layer built in C#, which drew invisible. Leaving the property null and out of the payload avoids both.
/// </summary>
[TestClass]
public sealed class LayerOpacityDefaultTests
{
    private const string ServiceUrl =
        "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/TrailRuns/FeatureServer/0";

    [TestMethod]
    public void MarkupLayerLeavesOpacityUnset()
    {
        // The parameterless constructor is the one Razor markup uses
        FeatureLayer layer = new();

        Assert.IsNull(layer.Opacity);
        Assert.IsFalse(HasOpacity(layer));
    }

    [TestMethod]
    public void CSharpLayerLeavesOpacityUnset()
    {
        FeatureLayer layer = new(ServiceUrl);

        Assert.IsNull(layer.Opacity);
        Assert.IsFalse(HasOpacity(layer));
    }

    [TestMethod]
    public void ExplicitOpacityIsSent()
    {
        FeatureLayer layer = new(ServiceUrl, opacity: 0.25);

        Assert.IsTrue(HasOpacity(layer, out double opacity));
        Assert.AreEqual(0.25, opacity);
    }

    [TestMethod]
    public void ExplicitZeroOpacityIsSent()
    {
        // Zero is a real value, not a stand-in for "unset"
        FeatureLayer layer = new(ServiceUrl, opacity: 0);

        Assert.IsTrue(HasOpacity(layer, out double opacity));
        Assert.AreEqual(0, opacity);
    }

    private static bool HasOpacity(Layer layer) => HasOpacity(layer, out _);

    private static bool HasOpacity(Layer layer, out double opacity)
    {
        string json = JsonSerializer.Serialize(layer, layer.GetType(), GeoBlazorSerialization.JsonSerializerOptions);
        using JsonDocument document = JsonDocument.Parse(json);

        if (document.RootElement.TryGetProperty("opacity", out JsonElement element))
        {
            opacity = element.GetDouble();

            return true;
        }

        opacity = 0;

        return false;
    }
}
