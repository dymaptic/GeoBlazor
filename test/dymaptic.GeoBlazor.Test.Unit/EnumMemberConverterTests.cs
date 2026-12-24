using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Serialization;
using System.Runtime.Serialization;
using System.Text.Json;
using System.Text.Json.Serialization;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class EnumMemberConverterTests
{
    [TestMethod]
    public void SlashLiteral_RoundTripsExactly()
    {
        AssertRoundTrip(WMSLayerFeatureInfoFormat.Text_Html, "\"text/html\"");
    }

    [TestMethod]
    public void UppercaseLiteral_RoundTripsExactly()
    {
        AssertRoundTrip(WMTSLayerServiceMode.KVP, "\"KVP\"");
    }

    [TestMethod]
    public void DottedNumericLiteral_RoundTripsExactly()
    {
        AssertRoundTrip(CapabilitiesVersion.One_1_2, "\"1.1.2\"");
    }

    [TestMethod]
    public void UnderscoreAndDigitLiteral_RoundTripsExactly()
    {
        AssertRoundTrip(TestLiteral.UnderscoreAndDigit, "\"value_2\"");
    }

    [TestMethod]
    public void QuoteAndControlCharacterLiteral_RoundTripsExactly()
    {
        AssertRoundTrip(TestLiteral.EscapedLiteral, "\"quote\\u0022and\\ncontrol\"");
    }

    [TestMethod]
    public void UnannotatedMember_UsesItsOwnName()
    {
        // The kebab-case fallback is gone: the [EnumMember] literal is the single source of
        // truth, so a member that declares none writes its own name rather than a transform of it.
        AssertRoundTrip(TestLiteral.TwoWords, "\"TwoWords\"");
    }

    [TestMethod]
    public void LabelPlacement_KeepsBothWireFormsAfterTheConverterRetirement()
    {
        // LabelPlacementStringConverter no longer inherits the retired EnumToKebabCaseStringConverter. It
        // writes the member's [EnumMember] literal and still reads the API form ArcGIS sends.
        Assert.AreEqual("\"above-center\"", JsonSerializer.Serialize(LabelPlacement.AboveCenter));
        Assert.AreEqual("\"above-start\"", JsonSerializer.Serialize(LabelPlacement.AboveStart));

        Assert.AreEqual(LabelPlacement.AboveCenter,
            JsonSerializer.Deserialize<LabelPlacement>("\"esriServerPointLabelPlacementAboveCenter\""));

        Assert.AreEqual(LabelPlacement.AboveCenter,
            JsonSerializer.Deserialize<LabelPlacement>("\"above-center\""));
    }

    [TestMethod]
    public void UnknownLiteral_ReturnsDefaultValue()
    {
        TestLiteral result = JsonSerializer.Deserialize<TestLiteral>("\"not-a-defined-value\"");

        Assert.AreEqual(TestLiteral.Default, result);
    }

    [TestMethod]
    public void NullLiteral_ReturnsDefaultValue()
    {
        TestLiteral result = JsonSerializer.Deserialize<TestLiteral>("null");

        Assert.AreEqual(TestLiteral.Default, result);
    }

    // A numeric-literal union serializes as a number, not the string "1" the string path
    // would emit, and both the JSON number and its string form read back.
    [TestMethod]
    public void NumericLiteral_ReadsNumberAndStringAndWritesANumber()
    {
        Assert.AreEqual(NumericLiteral.One, JsonSerializer.Deserialize<NumericLiteral>("1"));
        Assert.AreEqual(NumericLiteral.One, JsonSerializer.Deserialize<NumericLiteral>("\"1\""));
        Assert.AreEqual("1", JsonSerializer.Serialize(NumericLiteral.One));
    }

    [TestMethod]
    public void NegativeNumericLiteral_RoundTripsAsANegativeNumber()
    {
        // Convert keeps the analyzer from folding this to a constant-true assertion (MSTEST0032).
        Assert.AreEqual(-1, Convert.ToInt32(NumericLiteral.MinusOne));
        AssertRoundTrip(NumericLiteral.MinusOne, "-1");
    }

    [TestMethod]
    public void FractionalNumericLiteral_RoundTrips()
    {
        AssertRoundTrip(NumericLiteral.Zero_Five, "0.5");
        Assert.AreEqual(NumericLiteral.Zero_Five, JsonSerializer.Deserialize<NumericLiteral>("\"0.5\""));
    }

    // The parser admits a digit run of any length, and a run past decimal.MaxValue reaches neither the
    // decimal key nor a number write, so the literal's own text has to carry the round trip.
    [TestMethod]
    public void NumericLiteralBeyondDecimalRange_RoundTripsAsANumber()
    {
        const string huge = "10000000000000000000000000000000000000000";

        Assert.AreEqual(NumericLiteral.Huge, JsonSerializer.Deserialize<NumericLiteral>(huge));
        Assert.AreEqual(huge, JsonSerializer.Serialize(NumericLiteral.Huge));
    }

    // A string-backed enum keeps the string path even when one of its literals is a number, which is the
    // live shape of OrientedImageryLayerOrientedImageryType's "360".
    [TestMethod]
    public void StringLiteralNumericValue_StillWritesAString()
    {
        Assert.AreEqual("\"360\"", JsonSerializer.Serialize(StringLiteralNumericValue.ThreeHundredSixty));
    }

    // The parser's shape admits a leading zero but JSON forbids one, so the literal is normalized on both
    // the write and the read, and neither path may throw.
    [TestMethod]
    public void NumericLiteralWithLeadingZeros_RoundTrips()
    {
        const string normalized = "1234567890123456789012345678901234567890";

        Assert.AreEqual(normalized, JsonSerializer.Serialize(NumericLiteral.HugeWithLeadingZeros));
        Assert.AreEqual(NumericLiteral.HugeWithLeadingZeros, JsonSerializer.Deserialize<NumericLiteral>(normalized));
    }

    // Two literals that normalize to one JSON number are one value on the wire. The last declared member
    // wins, the same policy the decimal map carries, and it holds at either magnitude.
    [TestMethod]
    public void NumericLiteralCollision_ResolvesTheLastDeclaredMember()
    {
        Assert.AreEqual(CollidingLiteral.SecondOne, JsonSerializer.Deserialize<CollidingLiteral>("1"));
        Assert.AreEqual("1", JsonSerializer.Serialize(CollidingLiteral.SecondOne));
    }

    // The collision above resolves through the decimal map. A pair beyond decimal resolves through the
    // normalized map, which is the branch that carries the overflow read.
    [TestMethod]
    public void NumericLiteralCollisionBeyondDecimal_ResolvesTheLastDeclaredMember()
    {
        const string normalized = "10000000000000000000000000000000000000000";

        Assert.AreEqual(CollidingHugeLiteral.SecondHuge,
            JsonSerializer.Deserialize<CollidingHugeLiteral>(normalized));
    }

    private static void AssertRoundTrip<T>(T value, string expectedJson) where T : struct
    {
        string json = JsonSerializer.Serialize(value);
        T deserialized = JsonSerializer.Deserialize<T>(expectedJson);

        Assert.AreEqual(expectedJson, json);
        Assert.AreEqual(value, deserialized);
    }

    [JsonConverter(typeof(NumericEnumMemberConverter<NumericLiteral>))]
    private enum NumericLiteral
    {
        [EnumMember(Value = "0")]
        Zero = 0,
        [EnumMember(Value = "1")]
        One = 1,
        [EnumMember(Value = "-1")]
        MinusOne = -1,
        [EnumMember(Value = "0.5")]
        Zero_Five = 2,
        [EnumMember(Value = "10000000000000000000000000000000000000000")]
        Huge = 3,
        [EnumMember(Value = "00000000000000000000000000000000000000001234567890123456789012345678901234567890")]
        HugeWithLeadingZeros = 4
    }

    [JsonConverter(typeof(EnumMemberConverter<StringLiteralNumericValue>))]
    private enum StringLiteralNumericValue
    {
        [EnumMember(Value = "horizontal")]
        Horizontal,
        [EnumMember(Value = "360")]
        ThreeHundredSixty
    }

    [JsonConverter(typeof(EnumMemberConverter<TestLiteral>))]
    private enum TestLiteral
    {
        Default,
        [EnumMember(Value = "quote\"and\ncontrol")]
        EscapedLiteral,
        [EnumMember(Value = "value_2")]
        UnderscoreAndDigit,
        TwoWords
    }

    [JsonConverter(typeof(NumericEnumMemberConverter<CollidingLiteral>))]
    private enum CollidingLiteral
    {
        [EnumMember(Value = "1")]
        FirstOne = 0,
        [EnumMember(Value = "01")]
        SecondOne = 1
    }

    [JsonConverter(typeof(NumericEnumMemberConverter<CollidingHugeLiteral>))]
    private enum CollidingHugeLiteral
    {
        [EnumMember(Value = "10000000000000000000000000000000000000000")]
        FirstHuge = 0,
        [EnumMember(Value = "0000000000000000000010000000000000000000000000000000000000000")]
        SecondHuge = 1
    }
}