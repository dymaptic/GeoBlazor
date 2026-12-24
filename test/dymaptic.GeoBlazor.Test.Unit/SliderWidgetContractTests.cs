using dymaptic.GeoBlazor.Components.Widgets;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public sealed class SliderWidgetContractTests
{
    [TestMethod]
    [DataRow(typeof(BinaryColorSizeSliderWidget), "arcgis-slider-binary-color-size-legacy")]
    [DataRow(typeof(ClassedColorSliderWidget), "arcgis-slider-classed-color-legacy")]
    [DataRow(typeof(ClassedSizeSliderWidget), "arcgis-slider-classed-size-legacy")]
    [DataRow(typeof(ColorSizeSliderWidget), "arcgis-slider-color-size-legacy")]
    [DataRow(typeof(ColorSliderWidget), "arcgis-slider-color-legacy")]
    [DataRow(typeof(HeatmapSliderWidget), "arcgis-slider-heatmap-legacy")]
    [DataRow(typeof(OpacitySliderWidget), "arcgis-slider-opacity-legacy")]
    [DataRow(typeof(SizeSliderWidget), "arcgis-slider-size-legacy")]
    [DataRow(typeof(ScaleRangeSliderWidget), "arcgis-scale-range-slider")]
    public void SliderRendersAnArcGISWebComponent(Type widgetType, string tagName)
    {
        object widget = Activator.CreateInstance(widgetType)!;
        PropertyInfo componentProperty = widgetType.GetProperty("ArcGISComponent",
            BindingFlags.Instance | BindingFlags.NonPublic)!;
        Assert.IsTrue((bool)componentProperty.GetValue(widget)!,
            $"{widgetType.Name} must use the web-component lifecycle.");
        PropertyInfo tagProperty = widgetType.GetProperty("MapComponentTagName",
            BindingFlags.Instance | BindingFlags.NonPublic)!;
        Assert.AreEqual(tagName, tagProperty.GetValue(widget));
        string markup = RepositorySource.ReadScript(RepositorySource.CoreWidgetsDirectory,
            $"{widgetType.Name}.razor");
        StringAssert.Contains(markup, $"<{tagName}");
        StringAssert.Contains(markup, "widget-component-{Id}");
    }
}
