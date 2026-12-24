using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using Microsoft.JSInterop.Implementation;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression coverage for the payload classification in
///     <see cref="IJSStreamReferenceExtensions.ReadJsStreamReferenceAsJSON(IJSStreamReference, Type, long?, CancellationToken)" />.
///     JavaScript serializes a non-object value with <c>toString()</c>, so a string arrives as bare text while every
///     other value arrives as valid JSON; the reader may quote only the bare text. A bare <c>true</c> or <c>false</c>
///     was quoted into a string because the lookbehind meant to exclude those tokens sat behind the start-of-input
///     anchor, where no preceding characters exist.
/// </summary>
[TestClass]
public class JSStreamReferencePayloadClassificationTests
{
    [TestMethod]
    public async Task BooleanPayloadsAreReadAsBooleansOnANonBooleanReturnPath()
    {
        object? falseResult = await ReadPayloadAsObject("false");
        object? trueResult = await ReadPayloadAsObject("true");

        Assert.AreEqual(JsonValueKind.False, AsElement(falseResult).ValueKind,
            "A bare 'false' payload must stay a boolean instead of being quoted into the string \"false\".");
        Assert.AreEqual(JsonValueKind.True, AsElement(trueResult).ValueKind,
            "A bare 'true' payload must stay a boolean instead of being quoted into the string \"true\".");
    }

    [TestMethod]
    public async Task LeadingWhitespaceDoesNotDemoteABooleanPayloadToAString()
    {
        object? result = await ReadPayloadAsObject("  false");

        Assert.AreEqual(JsonValueKind.False, AsElement(result).ValueKind);
    }

    [TestMethod]
    public async Task MixedCaseBooleanTokensAreReadAsStrings()
    {
        object? result = await ReadPayloadAsObject("tRue");

        Assert.AreEqual(JsonValueKind.String, AsElement(result).ValueKind);
        Assert.AreEqual("tRue", AsElement(result).GetString());
    }

    [TestMethod]
    public async Task MixedCaseBooleanTokenWithLeadingWhitespaceIsReadAsAString()
    {
        object? result = await ReadPayloadAsObject(" tRue");

        Assert.AreEqual(JsonValueKind.String, AsElement(result).ValueKind);
        Assert.AreEqual(" tRue", AsElement(result).GetString());
    }

    [TestMethod]
    [DataRow(@"C:\temp", @"C:\temp")]
    [DataRow(@"say ""hi""", @"say ""hi""")]
    [DataRow(@"two words", @"two words")]
    [DataRow(@"01234", @"01234")]
    [DataRow(@"+1", @"+1")]
    [DataRow(@"5.", @"5.")]
    [DataRow(@".5", @".5")]
    [DataRow(@"1 2", @"1 2")]
    [DataRow(@"""hello", @"""hello")]
    [DataRow(@"{""a"":1", @"{""a"":1")]
    [DataRow(@"[1,2", @"[1,2")]
    public async Task BareTextPayloadsAreQuotedAndEscaped(string payload, string expectedValue)
    {
        // A backslash, a double quote, or inner whitespace in bare text must be escaped rather than wrapped in raw
        // quotes, and a numeric-looking token that JSON rejects must stay text instead of being read as a number.
        // These rows also cover text that only begins like JSON, which is text and not a truncated JSON value.
        JsonElement result = AsElement(await ReadPayloadAsObject(payload));

        Assert.AreEqual(JsonValueKind.String, result.ValueKind,
            $"The bare text payload '{payload}' must be read as a string.");
        Assert.AreEqual(expectedValue, result.GetString(),
            $"The bare text payload '{payload}' must round-trip without loss.");
    }

    [TestMethod]
    [DataRow("1e400")]
    [DataRow("-1e400")]
    public async Task NumbersOutsideDoubleRangeStayNumbers(string payload)
    {
        JsonElement result = AsElement(await ReadPayloadAsObject(payload));

        Assert.AreEqual(JsonValueKind.Number, result.ValueKind,
            $"The numeric payload '{payload}' must stay a number instead of being quoted into a string.");
        Assert.AreEqual(payload, result.GetRawText(),
            $"The numeric payload '{payload}' must keep its exact value.");
    }

    [TestMethod]
    public async Task NumberObjectArrayAndStringPayloadsAreClassifiedCorrectly()
    {
        Assert.AreEqual(JsonValueKind.Number, AsElement(await ReadPayloadAsObject("123")).ValueKind);
        Assert.AreEqual(JsonValueKind.Object, AsElement(await ReadPayloadAsObject("""{"a":1}""")).ValueKind);
        Assert.AreEqual(JsonValueKind.Array, AsElement(await ReadPayloadAsObject("[1,2]")).ValueKind);
        Assert.AreEqual(JsonValueKind.String, AsElement(await ReadPayloadAsObject("\"hello\"")).ValueKind);
        Assert.AreEqual("hello", AsElement(await ReadPayloadAsObject("hello")).GetString());
    }

    [TestMethod]
    public async Task NullAndEmptyStringPayloadsAreReadAsNull()
    {
        Assert.IsNull(await ReadPayloadAsObject("null"));
        Assert.IsNull(await ReadPayloadAsObject("empty-string"));
    }

    private static async Task<object?> ReadPayloadAsObject(string payload)
    {
        JSStreamReference reference = JSStreamReferenceFactory.Create(payload);

        return await reference.ReadJsStreamReferenceAsJSON(typeof(object));
    }

    private static JsonElement AsElement(object? value)
    {
        Assert.IsInstanceOfType<JsonElement>(value);

        return (JsonElement)value!;
    }
}