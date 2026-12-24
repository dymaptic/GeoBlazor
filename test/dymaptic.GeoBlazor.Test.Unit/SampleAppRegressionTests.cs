using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Reflection;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Defects found by walking the merged sample app on 2026-11-21. The browser suite reproduces each page's markup
///     in <c>SampleAppRegressionTests.razor</c>; these cover the same faults without a browser.
/// </summary>
[TestClass]
public sealed class SampleAppRegressionTests
{
    // Mirrors MapComponent.OnInitializedAsync: the generated registration runs first, and a child it does not
    // recognize falls back to the public RegisterChildComponent, which throws InvalidChildElementException.
    private static async Task Register(MapComponent parent, MapComponent child)
    {
        MethodInfo method = typeof(MapComponent).GetMethod("RegisterGeneratedChildComponent",
            BindingFlags.NonPublic | BindingFlags.Instance)!;

        if (!await (ValueTask<bool>)method.Invoke(parent, [child])!)
        {
            await parent.RegisterChildComponent(child);
        }
    }

    [TestMethod]
    public async Task ColorVariableAcceptsVisualVariableLegendOptions()
    {
        var colorVariable = new ColorVariable();
        var legendOptions = new VisualVariableLegendOptions();

        await Register(colorVariable, legendOptions);

        Assert.AreSame(legendOptions, colorVariable.LegendOptions);
    }

    [TestMethod]
    public async Task LegendWidgetAcceptsLegendStyle()
    {
        var legend = new LegendWidget();
        var style = new LegendStyle();

        await Register(legend, style);

        Assert.AreSame(style, legend.LegendStyle);
    }

    [TestMethod]
    public async Task PopupWidgetAcceptsPopupDockOptions()
    {
        var popup = new PopupWidget();
        var dockOptions = new PopupDockOptions();

        await Register(popup, dockOptions);

        Assert.AreSame(dockOptions, popup.DockOptions);
    }

    [TestMethod]
    public async Task EditorWidgetAcceptsEditorLayerInfo()
    {
        var editor = new EditorWidget();
        var layerInfo = new EditorLayerInfo();

        await Register(editor, layerInfo);

        Assert.IsNotNull(editor.LayerInfos);
        Assert.AreSame(layerInfo, editor.LayerInfos.Single());
    }

    /// <summary>The living-atlas page binds both coordinates to null until it has resolved an item.</summary>
    [TestMethod]
    public void NullLatitudeAndLongitudeMeanNoCenter()
    {
        var view = new MapView();
        MethodInfo reconcile = typeof(MapRenderRoot).GetMethod("ReconcileCenterParameters",
            BindingFlags.NonPublic | BindingFlags.Instance)!;

        reconcile.Invoke(view, [false, null, true, null, true, null]);
        Assert.IsNull(view.Center);

        reconcile.Invoke(view, [false, null, true, 34.0, true, null]);
        Assert.IsNull(view.Center);

        reconcile.Invoke(view, [false, null, true, 34.0, true, -117.0]);
        Assert.AreEqual(34.0, view.Center?.Latitude);
        Assert.AreEqual(-117.0, view.Center?.Longitude);
    }

    /// <summary>
    ///     The NLCD 2016 image service reports a band pixel count of 16,832,104,560, which does not fit in an
    ///     <see cref="int" />.
    /// </summary>
    [TestMethod]
    public void RasterBandStatisticsAcceptsAPixelCountBeyondInt32()
    {
        const string json = """{"min":0,"max":95,"avg":30.48,"stddev":32.69,"count":16832104560}""";

        RasterBandStatistics? statistics =
            JsonSerializer.Deserialize<RasterBandStatistics>(json, GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(statistics);
        Assert.AreEqual(16832104560L, statistics.Count);
    }

    /// <summary>
    ///     Retyping AreaMeasurement2DViewModel.Measurement to the measurement result interface left an interface with
    ///     no implementer, so instantiating an AreaMeasurement2DWidget threw while deserializing. The generator
    ///     stopped the throw by having <see cref="MultiTypeConverter{T}" /> skip an unimplemented interface, which
    ///     left the value null. <see cref="WidgetAreaMeasurement" /> is the implementer it was missing, so the shape
    ///     now arrives as data.
    /// </summary>
    [TestMethod]
    public void AreaMeasurementInterfaceDeserializesToItsImplementingRecord()
    {
        const string json = """{"area":12.5,"perimeter":14.2}""";

        IWidgetAreaMeasurement? measurement =
            JsonSerializer.Deserialize<IWidgetAreaMeasurement>(json, GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsInstanceOfType<WidgetAreaMeasurement>(measurement);
        Assert.AreEqual(12.5, measurement.Area);
        Assert.AreEqual(14.2, measurement.Perimeter);
    }
}
