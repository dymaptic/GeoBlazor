using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Enums;
using System.Reflection;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Tests for the ArcGIS map component widget migration infrastructure:
///     position-to-slot mapping, boolean attribute helpers, and widget classification flags.
/// </summary>
[TestClass]
public class WidgetMapComponentTests
{
    // Helper to call protected GetPositionSlot via reflection
    private static string? CallGetPositionSlot(Widget widget)
    {
        var method = typeof(Widget).GetMethod("GetPositionSlot",
            BindingFlags.NonPublic | BindingFlags.Instance);
        return (string?)method?.Invoke(widget, null);
    }

    // Helper to get protected property values via reflection
    private static T? GetProtectedProperty<T>(Widget widget, string propertyName)
    {
        var prop = typeof(Widget).GetProperty(propertyName,
            BindingFlags.NonPublic | BindingFlags.Instance);
        return (T?)prop?.GetValue(widget);
    }

    // Helper to call protected static methods via reflection
    private static string? CallBooleanToAttribute(bool? value)
    {
        var method = typeof(Widget).GetMethod("BooleanToAttribute",
            BindingFlags.NonPublic | BindingFlags.Static);
        return (string?)method?.Invoke(null, [value]);
    }

    private static string? CallInvertBooleanForAttribute(bool? value)
    {
        var method = typeof(Widget).GetMethod("InvertBooleanForAttribute",
            BindingFlags.NonPublic | BindingFlags.Static);
        return (string?)method?.Invoke(null, [value]);
    }

    #region GetPositionSlot Tests

    [TestMethod]
    [DataRow(OverlayPosition.TopLeft, "top-left")]
    [DataRow(OverlayPosition.TopRight, "top-right")]
    [DataRow(OverlayPosition.BottomLeft, "bottom-left")]
    [DataRow(OverlayPosition.BottomRight, "bottom-right")]
    [DataRow(OverlayPosition.TopLeading, "top-leading")]
    [DataRow(OverlayPosition.TopTrailing, "top-trailing")]
    [DataRow(OverlayPosition.BottomLeading, "bottom-leading")]
    [DataRow(OverlayPosition.BottomTrailing, "bottom-trailing")]
    [DataRow(OverlayPosition.Manual, "manual")]
    public void GetPositionSlot_ReturnsCorrectSlotName(OverlayPosition position, string expectedSlot)
    {
        var widget = new TestWidgetForSlots(position);
        Assert.AreEqual(expectedSlot, CallGetPositionSlot(widget));
    }

    [TestMethod]
    public void GetPositionSlot_NullPosition_ReturnsNull()
    {
        var widget = new TestWidgetForSlots(null);
        Assert.IsNull(CallGetPositionSlot(widget));
    }

    #endregion

    #region BooleanToAttribute Tests

    [TestMethod]
    public void BooleanToAttribute_True_ReturnsLowercaseTrue()
    {
        Assert.AreEqual("true", CallBooleanToAttribute(true));
    }

    [TestMethod]
    public void BooleanToAttribute_False_ReturnsLowercaseFalse()
    {
        Assert.AreEqual("false", CallBooleanToAttribute(false));
    }

    [TestMethod]
    public void BooleanToAttribute_Null_ReturnsNull()
    {
        Assert.IsNull(CallBooleanToAttribute(null));
    }

    #endregion

    #region InvertBooleanForAttribute Tests

    [TestMethod]
    public void InvertBooleanForAttribute_True_ReturnsFalse()
    {
        Assert.AreEqual("false", CallInvertBooleanForAttribute(true));
    }

    [TestMethod]
    public void InvertBooleanForAttribute_False_ReturnsTrue()
    {
        Assert.AreEqual("true", CallInvertBooleanForAttribute(false));
    }

    [TestMethod]
    public void InvertBooleanForAttribute_Null_ReturnsNull()
    {
        Assert.IsNull(CallInvertBooleanForAttribute(null));
    }

    #endregion

    #region ArcGISComponent / GeoBlazorWidget Flag Tests

    [TestMethod]
    public void HomeWidget_IsArcGISComponent()
    {
        var widget = new HomeWidget();
        Assert.IsTrue(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.AreEqual("arcgis-home", GetProtectedProperty<string>(widget, "MapComponentTagName"));
        Assert.IsFalse(GetProtectedProperty<bool>(widget, "GeoBlazorWidget"));
    }

    [TestMethod]
    public void LegendWidget_IsArcGISComponent()
    {
        var widget = new LegendWidget();
        Assert.IsTrue(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.AreEqual("arcgis-legend", GetProtectedProperty<string>(widget, "MapComponentTagName"));
    }

    [TestMethod]
    public void SearchWidget_IsArcGISComponent()
    {
        var widget = new SearchWidget();
        Assert.IsTrue(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.AreEqual("arcgis-search", GetProtectedProperty<string>(widget, "MapComponentTagName"));
    }

    [TestMethod]
    public void ZoomWidget_IsArcGISComponent()
    {
        var widget = new ZoomWidget();
        Assert.IsTrue(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.AreEqual("arcgis-zoom", GetProtectedProperty<string>(widget, "MapComponentTagName"));
    }

    [TestMethod]
    public void CompassWidget_IsArcGISComponent()
    {
        var widget = new CompassWidget();
        Assert.IsTrue(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.AreEqual("arcgis-compass", GetProtectedProperty<string>(widget, "MapComponentTagName"));
    }

    [TestMethod]
    public void PopupWidget_IsArcGISComponent()
    {
        var widget = new PopupWidget();
        Assert.IsTrue(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.AreEqual("arcgis-popup", GetProtectedProperty<string>(widget, "MapComponentTagName"));
        Assert.IsFalse(GetProtectedProperty<bool>(widget, "GeoBlazorWidget"));
    }

    [TestMethod]
    public void ListItemPanelWidget_IsClassBacked()
    {
        // ArcGIS 5.1.17 ships arcgis-layer-list-item-panel as JavaScript only, with no type declaration, so the
        // widget is generated from the core widgets/LayerList/ListItemPanel class and renders no element of its own.
        var widget = new ListItemPanelWidget();
        Assert.IsFalse(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.IsFalse(GetProtectedProperty<bool>(widget, "GeoBlazorWidget"));
    }

    [TestMethod]
    public void DefaultWidget_FlagsAreFalse()
    {
        // A widget that overrides neither flag keeps both false. PopupWidget stood in for this before the
        // widget migration, but it is an arcgis-popup map component now, so the test uses a plain widget.
        var widget = new TestWidgetForSlots(null);
        Assert.IsFalse(GetProtectedProperty<bool>(widget, "ArcGISComponent"));
        Assert.IsFalse(GetProtectedProperty<bool>(widget, "GeoBlazorWidget"));
    }

    #endregion
}

/// <summary>
///     Test widget that allows setting Position via constructor to avoid BL0005.
/// </summary>
internal sealed class TestWidgetForSlots : Widget
{
    public TestWidgetForSlots(OverlayPosition? position)
    {
        Position = position;
    }

    public override WidgetType Type => WidgetType.Home;
}