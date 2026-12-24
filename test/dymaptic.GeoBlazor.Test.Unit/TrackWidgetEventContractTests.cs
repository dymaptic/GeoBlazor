using dymaptic.GeoBlazor.Components.Widgets;
using Microsoft.JSInterop;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Text.RegularExpressions;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression coverage for the hand-written <c>track</c> listener removed from
///     <c>Scripts/trackWidget.ts</c>. That block ran <c>jsTrack.on('track', ...)</c> on the value returned by
///     <c>buildJsTrackWidgetGenerated</c> - which since the web-component migration is an
///     <c>&lt;arcgis-track&gt;</c> (a Lit element with no <c>on()</c> method and no <c>track</c> event), so
///     <c>buildJsTrackWidget</c> threw a <c>TypeError</c> and <c>addWidget</c> never completed. The callback it
///     tried to reach, <c>OnJsTrack</c>, no longer exists on <see cref="TrackWidget" /> either; the widget now
///     raises <c>arcgisComplete</c>/<c>arcgisError</c> from the generated file.
/// </summary>
/// <remarks>
///     Asserted against the shipped TypeScript rather than a rendered widget: the widget needs live browser
///     geolocation to raise a real event, and the failure the fix removed had no C#-observable signal beyond a
///     JSException surfacing out of the view's render loop. The invariant below - every <c>OnJs*</c> callback a
///     script invokes must exist as a <c>[JSInvokable]</c> member of the matching component - is what actually
///     catches this class of bug, and it fails on the pre-fix file.
/// </remarks>
[TestClass]
public sealed partial class TrackWidgetEventContractTests
{
    /// <summary>
    ///     Event wiring belongs to the generated builder. A listener added in the override file is either a
    ///     duplicate of a generated one or - as here - bound to an API the widget no longer has.
    /// </summary>
    [TestMethod]
    public void TrackWidgetOverrideAddsNoEventListeners()
    {
        string source = RepositorySource.ReadScript(RepositorySource.CoreScriptsDirectory, "trackWidget.ts");

        string[] legacyListeners = LegacyOnListenerPattern().Matches(source).Select(m => m.Value).ToArray();
        Assert.IsEmpty(legacyListeners,
            $"trackWidget.ts registers {legacyListeners.Length} legacy .on(...) listener(s): " +
            $"{string.Join(", ", legacyListeners)}. The <arcgis-track> web component has no on() method, " +
            "and the generated trackWidget.gb.ts owns all event wiring.");

        int domListeners = Regex.Matches(source, @"addEventListener\s*\(").Count;
        Assert.AreEqual(0, domListeners,
            $"trackWidget.ts registers {domListeners} addEventListener call(s). Event wiring belongs in " +
            "trackWidget.gb.ts, where the generator emits exactly one listener per ArcGIS event.");
    }

    /// <summary>
    ///     The pre-fix override invoked <c>OnJsTrack</c>, which <see cref="TrackWidget" /> does not declare -
    ///     so even if the listener had attached, the callback would have failed at the interop boundary.
    /// </summary>
    [TestMethod]
    [DataRow("trackWidget.ts")]
    [DataRow("trackWidget.gb.ts")]
    public void EveryCallbackInvokedByTrackWidgetScriptsExistsOnTheComponent(string fileName)
    {
        string source = RepositorySource.ReadScript(RepositorySource.CoreScriptsDirectory, fileName);

        string[] callbackNames = CallbackInvocationPattern().Matches(source)
            .Select(m => m.Groups["name"].Value)
            .Distinct()
            .ToArray();

        foreach (string callbackName in callbackNames)
        {
            MethodInfo? method = typeof(TrackWidget)
                .GetMethods(BindingFlags.Public | BindingFlags.Instance)
                .FirstOrDefault(m => m.Name == callbackName);

            Assert.IsNotNull(method,
                $"{fileName} invokes '{callbackName}' on the TrackWidget's .NET reference, but " +
                "TrackWidget has no public method by that name, so the call fails at runtime.");
            Assert.IsTrue(method.IsDefined(typeof(JSInvokableAttribute)),
                $"TrackWidget.{callbackName} is invoked from {fileName} but is not marked [JSInvokable].");
        }
    }

    /// <summary>
    ///     Guards the "fires twice" half of the bug: the generator emits one listener per ArcGIS event, and a
    ///     second registration for the same event would double every callback into .NET.
    /// </summary>
    [TestMethod]
    public void GeneratedTrackWidgetWiresEachArcGisEventExactlyOnce()
    {
        string source = RepositorySource.ReadScript(RepositorySource.CoreScriptsDirectory, "trackWidget.gb.ts");

        var registrationsByEvent = DomListenerPattern().Matches(source)
            .GroupBy(m => m.Groups["event"].Value)
            .ToDictionary(g => g.Key, g => g.Count());

        Assert.IsNotEmpty(registrationsByEvent,
            "No addEventListener calls were found in trackWidget.gb.ts; the event wiring this test guards " +
            "has moved or been dropped.");

        foreach ((string eventName, int count) in registrationsByEvent)
        {
            Assert.AreEqual(1, count,
                $"trackWidget.gb.ts registers {count} listeners for '{eventName}'; each duplicate fires the " +
                ".NET callback an extra time per ArcGIS event.");
        }
    }

    [GeneratedRegex(@"\.on\s*\(\s*['""][^'""]+['""]")]
    private static partial Regex LegacyOnListenerPattern();

    [GeneratedRegex(@"invokeMethodAsync\s*\(\s*['""](?<name>On[A-Za-z0-9_]+)['""]")]
    private static partial Regex CallbackInvocationPattern();

    [GeneratedRegex(@"addEventListener\s*\(\s*['""](?<event>[^'""]+)['""]")]
    private static partial Regex DomListenerPattern();
}