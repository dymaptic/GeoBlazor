using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Components.Widgets;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <see cref="AreaMeasurement3DWidget.Type" /> was copied from the 2D widget and reported
///     <see cref="WidgetType.AreaMeasurement2D" />.
/// </summary>
[TestClass]
public sealed class AreaMeasurement3DWidgetTypeTests
{
    [TestMethod]
    public void AreaMeasurement3DWidgetReportsTheThreeDimensionalType()
    {
        var widget = new AreaMeasurement3DWidget();

        Assert.AreEqual(WidgetType.AreaMeasurement3D, widget.Type);
    }
}
