using Bunit;
using dymaptic.GeoBlazor.Settings;
using Microsoft.Extensions.DependencyInjection;
using NSubstitute;
using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Enums;
using Microsoft.AspNetCore.Components;
using System.Reflection;


// CoordinateConversionWidget and FeatureWidget are marked [Experimental("GeoBlazor_Untested")]; covering them is the point.
#pragma warning disable GeoBlazor_Untested

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Baseline coverage for Pro issue #224 (V5 Phase 2.1). Five widgets had no test reference anywhere in the
///     tree: <see cref="CoordinateConversionWidget" />, <see cref="CatalogLayerListWidget" />,
///     <see cref="SwipeWidget" />, <see cref="FeatureWidget" />, and <see cref="AreaMeasurement3DWidget" />.
///     The render tests pin what each widget emits today (its <c>arcgis-*</c> element, slot, and label), so the
///     web-component migration that follows cannot silently change it. A final sweep over every concrete widget
///     class keeps the next untested widget from slipping in unnoticed.
/// </summary>
/// <remarks>
///     Rendered with bUnit and a loose <c>IJSRuntime</c>: nothing here needs a browser or a license, which is
///     why these run in <c>dotnet test</c>. Behavior that needs a live ArcGIS view stays in the browser
///     test runner (<c>ProWidgetTests.razor</c>).
/// </remarks>
[TestClass]
public sealed class WidgetBaselineTests : BunitContext
{
    [TestMethod]
    [DataRow(typeof(CoordinateConversionWidget), "arcgis-coordinate-conversion", WidgetType.CoordinateConversion)]
    [DataRow(typeof(CatalogLayerListWidget), "arcgis-catalog-layer-list", WidgetType.CatalogLayerList)]
    [DataRow(typeof(SwipeWidget), "arcgis-swipe", WidgetType.Swipe)]
    [DataRow(typeof(FeatureWidget), "arcgis-feature", WidgetType.Feature)]
    [DataRow(typeof(AreaMeasurement3DWidget), "arcgis-area-measurement-3d", WidgetType.AreaMeasurement3D)]
    public void WidgetDeclaresItsTagAndType(Type widgetType, string expectedTag, WidgetType expectedType)
    {
        var widget = (Widget)Activator.CreateInstance(widgetType)!;

        Assert.AreEqual(expectedType, widget.Type);
        Assert.AreEqual(expectedTag, GetTagName(widget));
        Assert.IsTrue(GetArcGISComponentFlag(widget), $"{widgetType.Name} should render as a web component.");
    }

    [TestMethod]
    [DataRow(typeof(CoordinateConversionWidget), "arcgis-coordinate-conversion")]
    [DataRow(typeof(CatalogLayerListWidget), "arcgis-catalog-layer-list")]
    [DataRow(typeof(SwipeWidget), "arcgis-swipe")]
    [DataRow(typeof(FeatureWidget), "arcgis-feature")]
    [DataRow(typeof(AreaMeasurement3DWidget), "arcgis-area-measurement-3d")]
    public void WidgetRendersItsElementWithPositionLabelAndId(Type widgetType, string expectedTag)
    {
        Configure();

        IRenderedComponent<IComponent> cut = Render(builder =>
        {
            builder.OpenComponent(0, widgetType);
            builder.AddComponentParameter(1, nameof(Widget.Position), OverlayPosition.BottomLeft);
            builder.AddComponentParameter(2, nameof(Widget.Label), "baseline label");
            builder.AddComponentParameter(3, nameof(Widget.View), new MapView());
            builder.CloseComponent();
        });

        var element = cut.Find(expectedTag);
        Assert.AreEqual("bottom-left", element.GetAttribute("slot"));
        Assert.AreEqual("baseline label", element.GetAttribute("label"));
        StringAssert.StartsWith(element.GetAttribute("id"), "widget-component-");
    }

    [TestMethod]
    [DataRow(typeof(CoordinateConversionWidget))]
    [DataRow(typeof(CatalogLayerListWidget))]
    [DataRow(typeof(SwipeWidget))]
    [DataRow(typeof(FeatureWidget))]
    [DataRow(typeof(AreaMeasurement3DWidget))]
    public void WidgetOmitsSlotWithoutPosition(Type widgetType)
    {
        Configure();

        IRenderedComponent<IComponent> cut = Render(builder =>
        {
            builder.OpenComponent(0, widgetType);
            builder.AddComponentParameter(1, nameof(Widget.View), new MapView());
            builder.CloseComponent();
        });

        Assert.IsNull(cut.Find(GetTagName((Widget)Activator.CreateInstance(widgetType)!)!).GetAttribute("slot"));
    }

    /// <summary>
    ///     Every concrete widget class must construct without arguments and, when it renders as a
    ///     web component, expose an <c>arcgis-*</c> tag. This is the baseline for the widgets that have no
    ///     dedicated test above.
    /// </summary>
    [TestMethod]
    public void EveryConcreteWidgetConstructsAndDeclaresATag()
    {
        List<string> failures = [];

        foreach (Type widgetType in GetConcreteWidgetTypes())
        {
            Widget widget;

            try
            {
                widget = (Widget)Activator.CreateInstance(widgetType)!;
            }
            catch (Exception ex)
            {
                failures.Add($"{widgetType.Name}: cannot be constructed ({ex.GetBaseException().Message}).");

                continue;
            }

            if (!GetArcGISComponentFlag(widget)) continue;

            string? tag = GetTagName(widget);

            if (tag is null || !tag.StartsWith("arcgis-", StringComparison.Ordinal))
            {
                failures.Add($"{widgetType.Name}: web component widget has tag '{tag}', expected 'arcgis-*'.");
            }
        }

        Assert.IsEmpty(failures, string.Join(Environment.NewLine, failures));
    }

    /// <summary>
    ///     A widget's <see cref="Widget.Type" /> must be the enum member named after the class. The entries in
    ///     <see cref="knownTypeMismatches" /> are existing defects, each tracked in its own issue; the test
    ///     fails if a new mismatch appears or a listed one is fixed without removing it from the list.
    /// </summary>
    [TestMethod]
    public void EveryWidgetTypeMatchesItsClassName()
    {
        List<string> mismatches = [];

        foreach (Type widgetType in GetConcreteWidgetTypes()
                     .Where(t => t.Name.EndsWith("Widget") && t.Name != nameof(Widget)))
        {
            if (Activator.CreateInstance(widgetType) is not Widget widget) continue;

            string expected = widgetType.Name[..^"Widget".Length];

            // Compared by value, not by name. WidgetType carries an [Obsolete] alias (FullScreen for
            // Fullscreen), and Enum.ToString picks between two names that share a value without a
            // documented rule, so the name test flipped whenever the enum's member count changed.
            if (!Enum.TryParse(expected, out WidgetType expectedMember) || expectedMember != widget.Type)
            {
                mismatches.Add($"{widgetType.Name}={widget.Type}");
            }
        }

        CollectionAssert.AreEquivalent(knownTypeMismatches, mismatches.ToList(),
            "Widget.Type no longer matches the recorded set of mismatched widgets.");
    }

    private static readonly List<string> knownTypeMismatches = [];

    private void Configure()
    {
        JSInterop.Mode = JSRuntimeMode.Loose;
        Services.AddSingleton(Substitute.For<IAppValidator>());
        Services.AddSingleton<JsModuleManager>();
    }

    private static IEnumerable<Type> GetConcreteWidgetTypes()
    {
        return typeof(Widget).Assembly.GetTypes()
            .Where(t => t is { IsAbstract: false, IsClass: true } && t.IsAssignableTo(typeof(Widget))
                && t.GetConstructor(Type.EmptyTypes) is not null);
    }

    private static string? GetTagName(Widget widget)
    {
        return (string?)typeof(Widget)
        .GetProperty("MapComponentTagName", BindingFlags.NonPublic | BindingFlags.Instance)!
        .GetValue(widget);
    }

    private static bool GetArcGISComponentFlag(Widget widget)
    {
        return (bool)typeof(Widget)
        .GetProperty("ArcGISComponent", BindingFlags.NonPublic | BindingFlags.Instance)!
        .GetValue(widget)!;
    }
}
