using dymaptic.GeoBlazor.Components.Widgets;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Checks every widget that opts into the web-component lifecycle: its Razor markup must render the
///     element named by <c>MapComponentTagName</c> and carry the <c>widget-component-{Id}</c> id the JS side
///     looks the element up by. A mismatch compiles fine and only fails in the browser.
/// </summary>
[TestClass]
public sealed class WidgetWebComponentContractTests
{
    public static IEnumerable<object[]> WebComponentWidgets =>
        typeof(Widget).Assembly.GetTypes()
            .Where(t => t is { IsAbstract: false, IsGenericTypeDefinition: false }
                && t.IsAssignableTo(typeof(Widget))
                && t.GetConstructor(Type.EmptyTypes) is not null)
            .Where(t => IsWebComponent(Activator.CreateInstance(t)!))
            .OrderBy(t => t.Name)
            .Select(t => new object[] { t.Name });

    [TestMethod]
    [DynamicData(nameof(WebComponentWidgets))]
    public void WidgetMarkupRendersItsDeclaredWebComponent(string widgetName)
    {
        Type widgetType = typeof(Widget).Assembly.GetTypes().Single(t => t.Name == widgetName);
        object widget = Activator.CreateInstance(widgetType)!;
        string tagName = (string)GetNonPublic(widget, "MapComponentTagName")!;
        Assert.IsFalse(string.IsNullOrWhiteSpace(tagName), $"{widgetName} declares no MapComponentTagName.");

        string markup = RepositorySource.ReadScript(RepositorySource.CoreWidgetsDirectory, $"{widgetName}.razor");
        StringAssert.Contains(markup, $"<{tagName}", $"{widgetName}.razor does not render <{tagName}>.");
        StringAssert.Contains(markup, "widget-component-{Id}",
            $"{widgetName}.razor is missing the widget-component-{{Id}} element id.");
    }

    [TestMethod]
    public void AtLeastOneWebComponentWidgetIsDiscovered()
    {
        // Guards the reflection filter: if it silently matches nothing, the data-driven test passes vacuously.
        Assert.IsGreaterThan(10, WebComponentWidgets.Count());
    }

    private static bool IsWebComponent(object widget) => (bool?)GetNonPublic(widget, "ArcGISComponent") == true;

    private static object? GetNonPublic(object instance, string propertyName) =>
        instance.GetType().GetProperty(propertyName, BindingFlags.Instance | BindingFlags.NonPublic
            | BindingFlags.Public)?.GetValue(instance);
}
