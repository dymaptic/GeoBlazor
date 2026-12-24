using System.Reflection;
using System.Runtime.Serialization;
using System.Text.Json;
using dymaptic.GeoBlazor.Attributes;
using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Enums;
using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Unit;


[TestClass]
public sealed class LegacyMemberShimTests
{
    [TestMethod]
    [DataRow(typeof(LayerType), "KnowledgeGraphSub", "KnowledgeGraphSublayer", "knowledge-graph-sublayer")]
    [DataRow(typeof(WidgetType), "FullScreen", "Fullscreen", "fullscreen")]
    public void EnumAliasesPreserveCurrentValuesAndWireLiterals(Type enumType, string oldName, string currentName,
        string wireValue)
    {
        FieldInfo? alias = enumType.GetField(oldName);

        Assert.IsNotNull(alias);
        Assert.IsNotNull(alias.GetCustomAttribute<ObsoleteAttribute>());
        Assert.IsNull(alias.GetCustomAttribute<EnumMemberAttribute>());
        Assert.IsNotNull(enumType.GetCustomAttribute<CodeGenerationIgnoreAttribute>());
        object value = alias.GetValue(null)!;

        Assert.AreEqual(Enum.Parse(enumType, currentName), value);
        Assert.AreEqual($"\"{wireValue}\"", JsonSerializer.Serialize(value, enumType));
        Assert.AreEqual(value, JsonSerializer.Deserialize($"\"{wireValue}\"", enumType));
    }

    /// <summary>
    ///     <c>ScaleBarWidget.Style</c> survives as an <c>[Obsolete]</c> forwarder that casts <c>ScaleBarWidgetStyle</c>
    ///     to <c>BarStyle</c>'s <c>ScaleBarStyle</c>. A cast copies the underlying number, not the member name, so the
    ///     two enums have to keep the same members in the same order and with the same wire values. Nothing else
    ///     enforces that, and a divergence would silently send the wrong style to the scale bar.
    /// </summary>
    [TestMethod]
    public void TheScaleBarStyleCastBetweenTheV4AndV5EnumsStillHolds()
    {
        Assert.AreEqual(Describe<ScaleBarWidgetStyle>(), Describe<ScaleBarStyle>(),
            "ScaleBarWidget.Style casts ScaleBarWidgetStyle to ScaleBarStyle, so the two enums must keep the same "
            + "members in the same order with the same wire values.");

        static string Describe<TEnum>() where TEnum : struct, Enum =>
            string.Join(", ", Enum.GetValues<TEnum>().Select(value =>
                $"{value}={Convert.ToInt32(value)}:"
                + $"{typeof(TEnum).GetField(value.ToString())?.GetCustomAttribute<EnumMemberAttribute>()?.Value}"));
    }

    [TestMethod]
    public async Task OldSpatialReferenceCallbackForwardsToCurrentHandler()
    {
        MethodInfo? forwarder = typeof(MapView).GetMethod("OnJavascriptSpatialReferenceChanged");

        Assert.IsNotNull(forwarder);
        Assert.AreEqual(typeof(MapRenderRoot), forwarder.DeclaringType);
        Assert.IsNotNull(forwarder.GetCustomAttribute<ObsoleteAttribute>());
        Assert.IsNotNull(forwarder.GetCustomAttribute<JSInvokableAttribute>());
        Assert.IsNotNull(forwarder.GetCustomAttribute<CodeGenerationIgnoreAttribute>());
        var reference = new SpatialReference();
        SpatialReference? observed = null;
        // The forwarder under test raises this parameter's callback, so the test has to set a
        // component parameter outside markup, which is the one thing BL0005 forbids.
#pragma warning disable BL0005
        var view = new MapView
        {
            OnSpatialReferenceChanged = EventCallback.Factory.Create<SpatialReference>(this,
                value => observed = value)
        };
#pragma warning restore BL0005

        await (Task)forwarder.Invoke(view, [reference])!;

        Assert.AreSame(reference, observed);

        await view.DisposeAsync();
        observed = null;
        await (Task)forwarder.Invoke(view, [reference])!;

        Assert.IsNull(observed, "Disposed views must not raise the callback.");
    }
}
