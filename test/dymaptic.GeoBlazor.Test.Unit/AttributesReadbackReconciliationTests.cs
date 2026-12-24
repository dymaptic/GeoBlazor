using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Globalization;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the reconciliation a JavaScript readback goes through, which is what keeps a graphic's attribute values
///     and their CLR types intact across an unrelated read. See `AttributesDictionary.MergeFromJavaScriptReadback`.
/// </summary>
[TestClass]
public class AttributesReadbackReconciliationTests
{
    [TestMethod]
    public void AnUnchangedDateOnlyKeepsItsTypeAndValue()
    {
        DateOnly original = new(2021, 1, 1);
        AttributesDictionary attributes = Attributes("DATE", original);

        attributes.MergeFromJavaScriptReadback(Attributes("DATE", new DateTime(2021, 1, 1)));

        Assert.AreEqual(typeof(DateOnly), attributes["DATE"]!.GetType());
        Assert.AreEqual(original, attributes["DATE"]);
    }

    [TestMethod]
    public void AnUnchangedDateOnlyReportedAsTextKeepsItsType()
    {
        DateOnly original = new(2021, 1, 1);
        AttributesDictionary attributes = Attributes("DATE", original);

        attributes.MergeFromJavaScriptReadback(Attributes("DATE", "2021-01-01"));

        Assert.AreEqual(typeof(DateOnly), attributes["DATE"]!.GetType());
        Assert.AreEqual(original, attributes["DATE"]);
    }

    [TestMethod]
    public void AnUnchangedTimeOnlyKeepsItsSubSecondPrecision()
    {
        TimeOnly original = new(12, 34, 56, 789);
        AttributesDictionary attributes = Attributes("TIME", original);

        // The write path carries a time to the second, so the readback returns it truncated.
        attributes.MergeFromJavaScriptReadback(Attributes("TIME", DateTime.Today.Add(new TimeSpan(0, 12, 34, 56))));

        Assert.AreEqual(typeof(TimeOnly), attributes["TIME"]!.GetType());
        Assert.AreEqual(original, attributes["TIME"]);
    }

    [TestMethod]
    public void AnUnchangedUnspecifiedDateTimeKeepsItsTicksAndKind()
    {
        DateTime original = DateTime.SpecifyKind(new DateTime(2021, 1, 1, 5, 34, 12), DateTimeKind.Unspecified)
            .AddTicks(1234);
        AttributesDictionary attributes = Attributes("DATETIME", original);

        attributes.MergeFromJavaScriptReadback(Attributes("DATETIME",
            new DateTimeOffset(2021, 1, 1, 5, 34, 12, TimeSpan.Zero).ToUnixTimeMilliseconds()));

        DateTime reconciled = (DateTime)attributes["DATETIME"]!;
        Assert.AreEqual(DateTimeKind.Unspecified, reconciled.Kind);
        Assert.AreEqual(original, reconciled);
        Assert.AreEqual(original.Ticks, reconciled.Ticks);
    }

    [TestMethod]
    public void AnUnchangedLocalDateTimeKeepsItsClockTimeAndKind()
    {
        DateTime original = new(2021, 1, 1, 5, 34, 12, DateTimeKind.Local);
        long epochMilliseconds = new DateTimeOffset(original).ToUnixTimeMilliseconds();
        AttributesDictionary attributes = Attributes("DATETIME", original);

        attributes.MergeFromJavaScriptReadback(Attributes("DATETIME", epochMilliseconds));

        DateTime reconciled = (DateTime)attributes["DATETIME"]!;
        Assert.AreEqual(DateTimeKind.Local, reconciled.Kind);
        Assert.AreEqual(original, reconciled);
    }

    [TestMethod]
    public void AnUnchangedUtcDateTimeKeepsItsKind()
    {
        DateTime original = new(2021, 1, 1, 5, 34, 12, DateTimeKind.Utc);
        AttributesDictionary attributes = Attributes("DATETIME", original);

        attributes.MergeFromJavaScriptReadback(Attributes("DATETIME", original.ToUniversalTime()
            .Subtract(DateTime.UnixEpoch).TotalMilliseconds));

        DateTime reconciled = (DateTime)attributes["DATETIME"]!;
        Assert.AreEqual(DateTimeKind.Utc, reconciled.Kind);
        Assert.AreEqual(original, reconciled);
    }

    [TestMethod]
    public void AnUnchangedDateTimeOffsetKeepsItsOffset()
    {
        DateTimeOffset original = new(2021, 1, 1, 5, 34, 12, TimeSpan.FromHours(5));
        AttributesDictionary attributes = Attributes("TIMESTAMP", original);

        attributes.MergeFromJavaScriptReadback(Attributes("TIMESTAMP", original.ToUnixTimeMilliseconds()));

        DateTimeOffset reconciled = (DateTimeOffset)attributes["TIMESTAMP"]!;
        Assert.AreEqual(original, reconciled, "an unchanged value keeps its exact offset, not just its instant");
        Assert.AreEqual(TimeSpan.FromHours(5), reconciled.Offset);
    }

    [TestMethod]
    public void AChangedDateTimeTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("DATETIME", new DateTime(2021, 1, 1, 5, 34, 12));
        long reported = new DateTimeOffset(2022, 6, 1, 0, 0, 0, TimeSpan.Zero).ToUnixTimeMilliseconds();

        attributes.MergeFromJavaScriptReadback(Attributes("DATETIME", reported));

        // The value changed, so the readback is the only evidence of what JavaScript holds. Reconciling a new instant
        // into the application's own DateTime would be a conversion the readback cannot justify.
        Assert.AreEqual(reported, attributes["DATETIME"]);
    }

    [TestMethod]
    public void AChangedDateOnlyWithATimeComponentTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("DATE", new DateOnly(2021, 1, 1));

        attributes.MergeFromJavaScriptReadback(Attributes("DATE", new DateTime(2021, 1, 1, 18, 45, 0)));

        // A time of day is information a DateOnly cannot hold, so truncating it into the old type would hide the change.
        Assert.AreEqual(new DateTime(2021, 1, 1, 18, 45, 0), attributes["DATE"]);
    }

    [TestMethod]
    public void AChangedDateOnlyAtMidnightTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("DATE", new DateOnly(2021, 1, 1));

        attributes.MergeFromJavaScriptReadback(Attributes("DATE", new DateTime(2021, 1, 2)));

        Assert.AreEqual(new DateTime(2021, 1, 2), attributes["DATE"]);
    }

    [TestMethod]
    public void AChangedTimeOnlyTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("TIME", new TimeOnly(12, 34, 56));

        attributes.MergeFromJavaScriptReadback(Attributes("TIME",
            DateTime.Today.Add(new TimeSpan(0, 13, 0, 0))));

        Assert.AreEqual(DateTime.Today.Add(new TimeSpan(0, 13, 0, 0)), attributes["TIME"]);
    }

    [TestMethod]
    public void AChangedDateTimeOffsetTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("TIMESTAMP",
            new DateTimeOffset(2021, 1, 1, 5, 34, 12, TimeSpan.Zero));

        long reported = new DateTimeOffset(2022, 6, 1, 0, 0, 0, TimeSpan.Zero).ToUnixTimeMilliseconds();
        attributes.MergeFromJavaScriptReadback(Attributes("TIMESTAMP", reported));

        Assert.AreEqual(reported, attributes["TIMESTAMP"]);
    }

    [TestMethod]
    public void ADateShapedStringKeepsItsTypeThroughTheRecordReader()
    {
        AttributesDictionary attributes = Attributes("TEXT", "2021-01-01");

        // A graphics layer carries no field types, so the reader parses date-shaped text. The merge is what keeps the
        // application's string a string.
        attributes.MergeFromJavaScriptReadback(new AttributesDictionary(
            [new AttributeSerializationRecord("TEXT", "2021-01-01", "[object String]")]));

        Assert.AreEqual("2021-01-01", attributes["TEXT"]);
        Assert.AreEqual(typeof(string), attributes["TEXT"]!.GetType());
    }

    [TestMethod]
    public void AChangedStringTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("TEXT", "before");

        attributes.MergeFromJavaScriptReadback(Attributes("TEXT", "after"));

        Assert.AreEqual("after", attributes["TEXT"]);
    }

    [TestMethod]
    public void AnUnchangedTimeOnlyReportedAsATimeOnlyKeepsItsSubSecondPrecision()
    {
        TimeOnly original = new(12, 34, 56, 789);
        AttributesDictionary attributes = Attributes("TIME", original);

        attributes.MergeFromJavaScriptReadback(new AttributesDictionary(
            [new AttributeSerializationRecord("TIME", "12:34:56", "time-only")]));

        Assert.AreEqual(original, attributes["TIME"]);
        Assert.AreEqual(typeof(TimeOnly), attributes["TIME"]!.GetType());
    }

    [TestMethod]
    public void ANumberTakesTheReportedValue()
    {
        AttributesDictionary attributes = Attributes("DOUBLE", 1.5m);

        attributes.MergeFromJavaScriptReadback(Attributes("DOUBLE", 2.25d));

        // Numbers are deliberately out of scope: the readback cannot tell a decimal from a double, and reconciling them
        // needs a precision rule of its own. The value JavaScript reports wins, as it did before this change.
        Assert.AreEqual(2.25d, attributes["DOUBLE"]);
    }

    [TestMethod]
    public void ANegativeNumberSurvivesTheRecordReader()
    {
        AttributesDictionary attributes = Attributes("NEGATIVE", -5d);

        attributes.MergeFromJavaScriptReadback(new AttributesDictionary(
            [new AttributeSerializationRecord("NEGATIVE", "-122.4", "[object Number]")]));

        Assert.AreEqual(-122.4d, attributes["NEGATIVE"]);
    }

    [TestMethod]
    public void AnOutOfRangeEpochIsNotThrownOn()
    {
        AttributesDictionary attributes = Attributes("DATETIME", new DateTime(2021, 1, 1));

        attributes.MergeFromJavaScriptReadback(Attributes("DATETIME", 9_000_000_000_000_000L));

        Assert.AreEqual(9_000_000_000_000_000L, attributes["DATETIME"]);
    }

    [TestMethod]
    public void ANonFiniteNumberIsNotThrownOn()
    {
        AttributesDictionary attributes = Attributes("DATETIME", new DateTime(2021, 1, 1));

        attributes.MergeFromJavaScriptReadback(Attributes("DATETIME", double.NaN));

        Assert.AreEqual(double.NaN, attributes["DATETIME"]);
    }

    [TestMethod]
    public void AKeyJavaScriptDroppedIsRemoved()
    {
        AttributesDictionary attributes = Attributes("KEPT", "kept");
        attributes.AddOrUpdate("DROPPED", "dropped").GetAwaiter().GetResult();

        attributes.MergeFromJavaScriptReadback(Attributes("KEPT", "kept"));

        Assert.IsFalse(attributes.ContainsKey("DROPPED"));
    }

    [TestMethod]
    public void AKeyJavaScriptAddedIsAdded()
    {
        AttributesDictionary attributes = Attributes("KEPT", "kept");

        attributes.MergeFromJavaScriptReadback(Attributes("ADDED", "added"));

        Assert.AreEqual("added", attributes["ADDED"]);
    }

    [TestMethod]
    public void ANullReportedValueReplacesTheExistingValue()
    {
        AttributesDictionary attributes = Attributes("VALUE", new DateOnly(2021, 1, 1));

        attributes.MergeFromJavaScriptReadback(Attributes("VALUE", null));

        Assert.IsNull(attributes["VALUE"]);
    }

    [TestMethod]
    public void CopyShallowDoesNotShareValuesWithTheOriginal()
    {
        AttributesDictionary original = Attributes("VALUE", "original");
        AttributesDictionary copy = original.CopyShallow();

        copy.MergeFromJavaScriptReadback(Attributes("VALUE", "changed"));

        Assert.AreEqual("original", original["VALUE"]);
        Assert.AreEqual("changed", copy["VALUE"]);
    }

    [TestMethod]
    public void ACustomNumericObjectIdFieldReadsAsAnObjectId()
    {
        AttributesDictionary attributes = new(
            [new AttributeSerializationRecord("Join_ID", "7156", "oid")]);

        Assert.AreEqual(typeof(ObjectId), attributes["Join_ID"]!.GetType());
        Assert.AreEqual(7156L, ((ObjectId)attributes["Join_ID"]!).NumericVal);

        // The object ID crosses back to JavaScript as a number, so FeatureLayerView.highlight matches the feature.
        Assert.AreEqual("oid", attributes.ToProtobufArray()[0].ValueType);

        AttributesDictionary roundTrip = new(attributes.ToProtobufArray());
        Assert.AreEqual(typeof(ObjectId), roundTrip["Join_ID"]!.GetType());
        Assert.AreEqual(7156L, ((ObjectId)roundTrip["Join_ID"]!).NumericVal);

        // A negative identifier is still the canonical form of its number, so it stays numeric.
        AttributesDictionary negative = new(
            [new AttributeSerializationRecord("Join_ID", "-42", "oid")]);

        Assert.AreEqual(-42L, ((ObjectId)negative["Join_ID"]!).NumericVal);
        Assert.AreEqual("oid", negative.ToProtobufArray()[0].ValueType);

        AttributesDictionary negativeRoundTrip = new(negative.ToProtobufArray());
        Assert.AreEqual(-42L, ((ObjectId)negativeRoundTrip["Join_ID"]!).NumericVal);

        AttributesDictionary negativeFromCode = Attributes("Join_ID", new ObjectId(-42L));
        Assert.AreEqual("oid", negativeFromCode.ToProtobufArray()[0].ValueType);
    }

    [TestMethod]
    public void ACustomTextObjectIdFieldKeepsItsText()
    {
        AttributesDictionary attributes = new(
            [new AttributeSerializationRecord("Join_ID", "0012", "oid-text")]);

        ObjectId objectId = (ObjectId)attributes["Join_ID"]!;
        Assert.AreEqual("0012", objectId.StringVal);
        Assert.AreEqual("oid-text", attributes.ToProtobufArray()[0].ValueType);

        AttributesDictionary roundTrip = new(attributes.ToProtobufArray());
        Assert.AreEqual(typeof(ObjectId), roundTrip["Join_ID"]!.GetType());
        Assert.AreEqual("0012", ((ObjectId)roundTrip["Join_ID"]!).StringVal);

        // JavaScript labels an oid field "oid" for a string value too, so a non-canonical number keeps its text.
        AttributesDictionary fromJavaScript = new(
            [new AttributeSerializationRecord("Join_ID", "0012", "oid")]);

        Assert.AreEqual("0012", ((ObjectId)fromJavaScript["Join_ID"]!).StringVal);
        Assert.AreEqual("oid-text", fromJavaScript.ToProtobufArray()[0].ValueType);

        // An explicit text label wins even when the text is the canonical form of a number.
        AttributesDictionary canonicalText = new(
            [new AttributeSerializationRecord("Join_ID", "12", "oid-text")]);

        Assert.AreEqual("12", ((ObjectId)canonicalText["Join_ID"]!).StringVal);
        Assert.AreEqual("oid-text", canonicalText.ToProtobufArray()[0].ValueType);

        AttributesDictionary canonicalTextRoundTrip = new(canonicalText.ToProtobufArray());
        Assert.AreEqual("12", ((ObjectId)canonicalTextRoundTrip["Join_ID"]!).StringVal);
        Assert.AreEqual("oid-text", canonicalTextRoundTrip.ToProtobufArray()[0].ValueType);
    }

    [TestMethod]
    public void ACustomObjectIdFieldDeserializesThroughTheRecordReader()
    {
        AttributeDeserializationRecord record = (AttributeDeserializationRecord)
            new AttributeSerializationRecord("Join_ID", "7156", "oid").FromSerializationRecord();

        Assert.AreEqual(typeof(ObjectId), record.Value!.GetType());
        Assert.AreEqual(7156L, ((ObjectId)record.Value!).NumericVal);

        AttributeDeserializationRecord textRecord = (AttributeDeserializationRecord)
            new AttributeSerializationRecord("Join_ID", "0012", "oid-text").FromSerializationRecord();

        Assert.AreEqual(typeof(ObjectId), textRecord.Value!.GetType());
        Assert.AreEqual("0012", ((ObjectId)textRecord.Value!).StringVal);

        AttributeDeserializationRecord canonicalTextRecord = (AttributeDeserializationRecord)
            new AttributeSerializationRecord("Join_ID", "12", "oid-text").FromSerializationRecord();

        Assert.AreEqual(typeof(ObjectId), canonicalTextRecord.Value!.GetType());
        Assert.AreEqual("12", ((ObjectId)canonicalTextRecord.Value!).StringVal);

        AttributeDeserializationRecord jsTextRecord = (AttributeDeserializationRecord)
            new AttributeSerializationRecord("Join_ID", "0012", "oid").FromSerializationRecord();

        Assert.AreEqual(typeof(ObjectId), jsTextRecord.Value!.GetType());
        Assert.AreEqual("0012", ((ObjectId)jsTextRecord.Value!).StringVal);
    }

    [TestMethod]
    public void ANegativeObjectIdFormatsInvariantlyUnderAnotherCulture()
    {
        CultureInfo originalCulture = CultureInfo.CurrentCulture;

        try
        {
            CultureInfo.CurrentCulture = new CultureInfo("sv-SE");
            ObjectId objectId = new(-42L);

            Assert.AreEqual("-42", objectId.StringVal);
            Assert.AreEqual("oid", Attributes("Join_ID", objectId).ToProtobufArray()[0].ValueType);
            Assert.AreEqual("-42", JsonSerializer.Serialize(objectId));
        }
        finally
        {
            CultureInfo.CurrentCulture = originalCulture;
        }
    }

    [TestMethod]
    public void ObjectIdJsonSerializationKeepsTextIdentifiers()
    {
        Assert.AreEqual("12", JsonSerializer.Serialize(new ObjectId(12L)));
        Assert.AreEqual("-42", JsonSerializer.Serialize(new ObjectId(-42L)));
        Assert.AreEqual(-42L, new ObjectId("-42").NumericVal);
        Assert.AreEqual("\"0012\"", JsonSerializer.Serialize(new ObjectId("0012")));

        AttributesDictionary textAttributes = new(
            [new AttributeSerializationRecord("Join_ID", "12", "oid-text")]);
        ObjectId textId = (ObjectId)textAttributes["Join_ID"]!;
        Assert.AreEqual("\"12\"", JsonSerializer.Serialize(textId));
        ObjectId numericFromJson = JsonSerializer.Deserialize<ObjectId>("\"7156\"")!;
        Assert.AreEqual("7156", JsonSerializer.Serialize(numericFromJson));
        Assert.AreEqual("\"0012\"", JsonSerializer.Serialize(
            JsonSerializer.Deserialize<ObjectId>("\"0012\"")!));
    }

    private static AttributesDictionary Attributes(string key, object? value)
    {
        return new AttributesDictionary(new Dictionary<string, object?> { { key, value } });
    }
}
