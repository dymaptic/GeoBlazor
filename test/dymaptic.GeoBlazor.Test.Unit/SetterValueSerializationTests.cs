using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Pins what a generated property setter sends to JavaScript today, and what it would send if the setter path
///     serialized with <see cref="GeoBlazorSerialization.JsonSerializerOptions" /> instead of Blazor's JavaScript
///     interop defaults.
/// </summary>
/// <remarks>
///     Candidate 4 of <c>Plans/2026-11-24-interop-optimization-plan.md</c> proposed switching the 5,904 generated
///     simple setters to GeoBlazor's options, on the theory that an enum reaches JavaScript as a number instead of
///     its ArcGIS literal. That theory does not survive measurement: every enum declares its converter as a
///     <c>[JsonConverter]</c> attribute on the type, so both option sets write the same literal, and the same holds
///     for longs, dates, GUIDs, colors, print-format lists and component graphs. The one difference this test does
///     find is that GeoBlazor's options omit null members, which changes what ArcGIS receives for absent values
///     without making anything more correct. Recorded here so the decision rests on evidence and a future change to
///     either option set fails loudly.
/// </remarks>
[TestClass]
public sealed class SetterValueSerializationTests
{
    /// <summary>
    ///     The values a generated simple setter can carry, serialized both ways. Every case but the last two is
    ///     identical, so switching the setter path would buy nothing for those payloads.
    /// </summary>
    [TestMethod]
    public void SetterValuesSerializeIdenticallyWithEitherOptionSet()
    {
        (string Name, object? Value)[] cases =
        [
            ("enum with EnumMemberConverter", BlendMode.Multiply),
            ("enum with the TypeScript enum converter", AngleAlignment.Map),
            ("long", 1234567890123L),
            ("int", 42),
            ("double", 4.5),
            ("string", "abc"),
            ("null string", null),
            ("null double", (double?)null),
            ("enum array", new[] { BlendMode.Multiply, BlendMode.Average }),
            ("print format list", new List<PrintFormat> { PrintFormat.Pdf, PrintFormat.Png8 }),
            ("unrestricted print format", PrintFormat.All),
            ("guid", Guid.Parse("11111111-2222-3333-4444-555555555555")),
            ("nullable datetime", (DateTime?)new DateTime(2026, 11, 24, 12, 0, 0, DateTimeKind.Utc)),
            ("color", new MapColor("red")),
            ("component", new SpatialReference(102100))
        ];

        foreach ((string name, object? value) in cases)
        {
            string interop = SerializeWithInteropDefaults(value);
            string geoBlazor = SerializeWithGeoBlazorOptions(value);

            Assert.AreEqual(interop, geoBlazor,
                $"'{name}' must serialize the same either way; a difference here is the only thing a setter "
                + "would gain from GeoBlazor's options.");
        }
    }

    /// <summary>
    ///     An enum's literal comes from the converter attribute on the enum type, which every serializer options
    ///     instance honors. This is the payload candidate 4 predicted would arrive as a number.
    /// </summary>
    [TestMethod]
    public void AnEnumReachesJavaScriptAsItsArcGISLiteralWithEitherOptionSet()
    {
        Assert.AreEqual("\"multiply\"", SerializeWithInteropDefaults(BlendMode.Multiply));
        Assert.AreEqual("\"multiply\"", SerializeWithGeoBlazorOptions(BlendMode.Multiply));
    }

    /// <summary>
    ///     The single difference the two option sets do have: GeoBlazor's options omit a member whose value is
    ///     null, and Blazor's interop defaults write it. A record-valued property whose absent member means "clear
    ///     this" would arrive as an absent member instead of a null one.
    /// </summary>
    [TestMethod]
    public void GeoBlazorOptionsOmitNullMembersThatInteropDefaultsWrite()
    {
        SetterPayload payload = new("value", null, BlendMode.Multiply, 3);

        Assert.AreEqual("""{"name":"value","missing":null,"mode":"multiply","count":3}""",
            SerializeWithInteropDefaults(payload));

        Assert.AreEqual("""{"name":"value","mode":"multiply","count":3}""",
            SerializeWithGeoBlazorOptions(payload));
    }

    /// <summary>
    ///     Blazor's JavaScript interop defaults, the option set a generated setter's argument travels with today:
    ///     the web defaults, which is what <c>JsonSerializerDefaults.Web</c> means.
    /// </summary>
    private static string SerializeWithInteropDefaults(object? value)
    {
        return JsonSerializer.Serialize(value, s_interopDefaults);
    }

    private static string SerializeWithGeoBlazorOptions(object? value)
    {
        return JsonSerializer.Serialize(value, GeoBlazorSerialization.JsonSerializerOptions);
    }

    private static readonly JsonSerializerOptions s_interopDefaults = new(JsonSerializerDefaults.Web);

    /// <summary>
    ///     A record-shaped property value with a null member, an enum member and a number, the shapes a setter
    ///     carries.
    /// </summary>
    private sealed record SetterPayload(string? Name, string? Missing, BlendMode Mode, int Count);
}
