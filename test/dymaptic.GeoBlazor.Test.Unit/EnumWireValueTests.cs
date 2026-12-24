using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Components.Symbols;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Extensions;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Reflection;
using System.Runtime.Serialization;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the enum values that cross the protobuf wire boundary, where the record bypasses
///     <c>JsonSerializer</c> and the enum is stringified inline. The wire literal is the member's
///     <see cref="EnumMemberAttribute" /> value, so the write side has to emit it and the read side has
///     to accept it again.
/// </summary>
[TestClass]
public class EnumWireValueTests
{
    [TestMethod]
    public void ProtobufWriteSite_EmitsTheEnumMemberLiteral()
    {
        var point = new DirectionPoint(DirectionPointType: DirectionPointType.DirectionPoint);

        Assert.AreEqual("DirectionPoint", point.ToProtobuf().DirectionPointType);
    }

    [TestMethod]
    public void ProtobufWriteSite_EmitsTheCimEnumMemberLiteral()
    {
        var expressionInfo = new CIMExpressionInfo("1 + 1", ReturnType: CIMExpressionReturnType.Default);

        Assert.AreEqual("Default", expressionInfo.ToProtobuf().ReturnType);
    }

    [TestMethod]
    public void ProtobufReadSite_ReadsBackAMultiWordWireValue()
    {
        MapFont font = new(family: "Arial", decoration: TextDecoration.LineThrough);
        MapFontSerializationRecord record = font.ToProtobuf();

        Assert.AreEqual("line-through", record.Decoration);

        MapFont? restored = record.FromSerializationRecord() as MapFont;

        Assert.IsNotNull(restored);
        Assert.AreEqual(TextDecoration.LineThrough, restored.Decoration);
    }

    [TestMethod]
    public void ReflectiveReadSite_ReadsBackAMultiWordWireValue()
    {
        var stop = new Stop();

        CimReflectionHelpers.SetEnum(typeof(Stop), stop, nameof(Stop.Status), "not-reached");

        Assert.AreEqual(Status.NotReached, stop.Status);
    }

    [TestMethod]
    public void ProtobufWriteSite_EmitsTheKebabWireValueForAnUnannotatedEnum()
    {
        // PopupExpressionInfoReturnType declares no [EnumMember] attribute, so its wire value is the
        // kebab-case member name, which is also what its JsonConverter writes.
        var expressionInfo = new PopupExpressionInfo(returnType: PopupExpressionInfoReturnType.Number);
        PopupExpressionInfoSerializationRecord record = expressionInfo.ToProtobuf();

        Assert.AreEqual("number", record.ReturnType);

        PopupExpressionInfo? restored = record.FromSerializationRecord() as PopupExpressionInfo;

        Assert.IsNotNull(restored);
        Assert.AreEqual(PopupExpressionInfoReturnType.Number, restored.ReturnType);
    }

    [TestMethod]
    public void ProtobufWriteSite_OmitsAnAbsentEnum()
    {
        // A null enum used to reach the wire as an empty string, which the read side could not parse.
        var expressionInfo = new PopupExpressionInfo();

        Assert.IsNull(expressionInfo.ToProtobuf().ReturnType);
    }

    [TestMethod]
    public void ProtobufRoundTrip_PreservesTheLineStyleTheWritersPopulate()
    {
        // The writers put the line style on Style, so reading only LineStyle used to drop it.
        SimpleLineSymbol line = new(width: new Dimension(2), style: LineStyle.Dash);
        SymbolSerializationRecord record = line.ToProtobuf();

        Assert.AreEqual("dash", record.Style);

        SimpleLineSymbol? restored = record.FromSerializationRecord() as SimpleLineSymbol;

        Assert.IsNotNull(restored);
        Assert.AreEqual(LineStyle.Dash, restored.Style);
    }

    [TestMethod]
    public void ProtobufRoundTrip_PreservesTheLineStyleOnASimpleMarkerOutline()
    {
        // An outline crosses the wire as a "simple-line" record, so the read path only restores its style
        // when it is handed the isOutline flag; the marker's outline is the caller that sets it.
        SimpleMarkerSymbol marker = new(outline: new Outline(style: LineStyle.Dot));
        SymbolSerializationRecord record = marker.ToProtobuf();

        Assert.AreEqual("simple-line", record.Outline!.Type);
        Assert.AreEqual("dot", record.Outline.Style);

        SimpleMarkerSymbol? restored = record.FromSerializationRecord() as SimpleMarkerSymbol;

        Assert.IsNotNull(restored);
        Assert.IsNotNull(restored.Outline);
        Assert.AreEqual(LineStyle.Dot, restored.Outline.Style);
    }

    [TestMethod]
    public void ProtobufReadSite_ReadsTheLegacyOutlineTypeString()
    {
        // An outline record that carries the "outline" type string, rather than "simple-line", reaches the
        // separate read branch that shares the same line-style lookup.
        SymbolSerializationRecord record = new(Id: Guid.NewGuid().ToString(), Type: "outline", Color: null)
        {
            Style = "dash"
        };

        Outline? restored = record.FromSerializationRecord() as Outline;

        Assert.IsNotNull(restored);
        Assert.AreEqual(LineStyle.Dash, restored.Style);
    }

    /// <summary>
    ///     The JSON read path resolves <c>listMode</c> through the same wire helpers, so the ArcGIS
    ///     literals "hide" and "hide-children" reach their members instead of the case-sensitive parse
    ///     that left every one of them on <see cref="ListMode.Show" />.
    /// </summary>
    [TestMethod]
    public void LayerConverter_ReadsTheListModeWireLiteral()
    {
        Layer? layer = JsonSerializer.Deserialize<Layer>("{\"type\":\"not-a-real-layer\",\"listMode\":\"hide\"}");

        // UnknownLayer is the fall-through result this converter returns, and the only place the parsed
        // listMode is observable, so the experimental-API diagnostic is suppressed for the assertion only.
#pragma warning disable GeoBlazor_Untested
        Assert.IsInstanceOfType<UnknownLayer>(layer);
        Assert.AreEqual(ListMode.Hide, ((UnknownLayer)layer!).ListMode);
#pragma warning restore GeoBlazor_Untested
    }

    /// <summary>
    ///     A layer view type that is not one of the converter's own cases reaches the <c>LayerType</c>
    ///     parse, where an acronym literal such as "wmts" has to be read case-insensitively to resolve.
    /// </summary>
    [TestMethod]
    public void LayerViewConverter_ReadsTheLayerTypeWireLiteral()
    {
        LayerView? layerView = JsonSerializer.Deserialize<LayerView>("{\"type\":\"wmts\"}");

        Assert.IsNotNull(layerView);
        Assert.AreEqual(LayerType.WMTS, layerView.Type);
    }

    /// <summary>
    ///     Every member that declares an <see cref="EnumMemberAttribute" /> must survive a round trip
    ///     through the wire helpers, so the literal is verified per enum instead of assumed.
    /// </summary>
    [TestMethod]
    public void EveryAnnotatedMember_RoundTripsThroughTheWireHelpers()
    {
        MethodInfo toWireValue = typeof(EnumExtensions)
            .GetMethods()
            .Single(m => m.Name == nameof(EnumExtensions.ToWireValue) && m.IsGenericMethod);

        MethodInfo fromWireValue = typeof(EnumExtensions)
            .GetMethods()
            .Single(m => m.Name == nameof(EnumExtensions.FromWireValue) && m.IsGenericMethod);

        int verified = 0;

        foreach (Type enumType in typeof(MapFont).Assembly.GetTypes().Where(t => t.IsEnum))
        {
            MethodInfo toWire = toWireValue.MakeGenericMethod(enumType);
            MethodInfo fromWire = fromWireValue.MakeGenericMethod(enumType);

            foreach (System.Reflection.FieldInfo field in enumType.GetFields(BindingFlags.Public | BindingFlags.Static))
            {
                EnumMemberAttribute? attribute = field.GetCustomAttribute<EnumMemberAttribute>();

                if (attribute?.Value is null)
                {
                    continue;
                }

                object value = field.GetValue(null)!;
                string literal = (string)toWire.Invoke(null, [value])!;

                Assert.AreEqual(attribute.Value, literal, $"{enumType.Name}.{field.Name} wrote the wrong literal");
                Assert.AreEqual(value, fromWire.Invoke(null, [literal]), $"{enumType.Name}.{field.Name} did not read back");

                verified++;
            }
        }

        Assert.IsGreaterThan(0, verified, "No annotated enum members were found to verify.");
    }
}