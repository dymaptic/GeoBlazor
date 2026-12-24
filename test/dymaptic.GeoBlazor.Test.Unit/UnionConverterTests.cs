using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Pins the union converter's behaviour. Issue #108: <c>UnionConverter.HandleObject</c> could deserialize a
///     candidate from a consumed reader, and the surrounding array loop kept reading past the value it had just
///     produced, so the enclosing object saw a spent reader.
/// </summary>
[TestClass]
public class UnionConverterTests
{
    private static readonly JsonSerializerOptions options = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    [TestMethod]
    public void SingleContentObjectRoundTrips()
    {
        PopupTemplateContent original = PopupTemplateContent.FromContent(new TextContent("hello"));
        string json = JsonSerializer.Serialize(original, options);
        PopupTemplateContent? restored = JsonSerializer.Deserialize<PopupTemplateContent>(json, options);

        Assert.IsNotNull(restored);
        Assert.AreEqual(1, restored.Contents?.Count);
        Assert.AreEqual("hello", Assert.IsInstanceOfType<TextContent>(restored.Contents![0]).Text);
    }

    [TestMethod]
    public void ListOfContentObjectsRoundTrips()
    {
        // The implicit Content[] operator builds the collection form without setting a component parameter
        // outside its component, which the BL0005 analyzer rejects.
        PopupTemplateContent original = new List<Content> { new TextContent("first"), new TextContent("second") };

        string json = JsonSerializer.Serialize(original, options);
        PopupTemplateContent? restored = JsonSerializer.Deserialize<PopupTemplateContent>(json, options);

        Assert.IsNotNull(restored);
        Assert.AreEqual(2, restored.Contents?.Count);
    }

    [TestMethod]
    public void UnionInsideAnObjectLeavesTheReaderUsableForSiblings()
    {
        // The union sits in the middle of an object, so an over-read consumes the sibling that follows it.
        const string json = """
                            {
                              "content": [ { "type": "text", "text": "hello" } ],
                              "trailing": "still readable"
                            }
                            """;

        Enclosing enclosing = JsonSerializer.Deserialize<Enclosing>(json, options)!;

        Assert.IsNotNull(enclosing.Content);
        Assert.AreEqual("still readable", enclosing.Trailing);
    }

    [TestMethod]
    public void UnknownDiscriminatorDoesNotThrow()
    {
        const string json = """
                            {
                              "content": [ { "type": "no-such-content-type", "text": "hello" } ],
                              "trailing": "still readable"
                            }
                            """;

        Enclosing? enclosing = null;
        Exception? thrown = null;

        try
        {
            enclosing = JsonSerializer.Deserialize<Enclosing>(json, options);
        }
        catch (Exception ex)
        {
            thrown = ex;
        }

        Assert.IsNull(thrown, $"An unknown discriminator must not fail the conversion: {thrown}");
        Assert.AreEqual("still readable", enclosing?.Trailing);
    }

    /// <summary>
    ///     A generated union declares its scalar arms nullable, and its one constructor takes every arm as an
    ///     optional parameter, which C# does not turn into a parameterless constructor. Reading a bare number
    ///     therefore threw <see cref="MissingMethodException" /> before the reader learned to build the instance
    ///     without one.
    /// </summary>
    [TestMethod]
    public void ANullableNumericArmReadsABareNumber()
    {
        GraphPropertyDefaultValue? restored = JsonSerializer.Deserialize<GraphPropertyDefaultValue>("5", options);

        Assert.IsNotNull(restored, "A bare number must fill the union's numeric arm rather than read back as null.");
        Assert.AreEqual(5d, restored.GraphPropertyDefaultValueDouble);
        Assert.IsNull(restored.GraphPropertyDefaultValueString);
    }

    /// <summary>
    ///     The boolean arm is the one token type the numeric and string cases do not reach, and it is nullable and
    ///     constructor-less for the same reasons.
    /// </summary>
    [TestMethod]
    public void ANullableBooleanArmReadsABareBoolean()
    {
        ValidBindParameterType? restored = JsonSerializer.Deserialize<ValidBindParameterType>("true", options);

        Assert.IsNotNull(restored, "A bare boolean must fill the union's boolean arm.");
        Assert.IsTrue(restored.ValidBindParameterTypeBool, "The boolean arm did not take the value.");
    }

    /// <summary>
    ///     <see cref="Nullable{T}" /> is a generic type with one type argument, so an array-valued union whose arms
    ///     are all nullable scalars used to select a scalar arm as its collection arm and then throw
    ///     <see cref="ArgumentException" /> writing an element into it. It has no collection arm to read into, so it
    ///     skips the value.
    /// </summary>
    [TestMethod]
    public void AnArrayPayloadOnAUnionWithNoCollectionArmIsSkipped()
    {
        GraphPropertyDefaultValue? restored = JsonSerializer.Deserialize<GraphPropertyDefaultValue>("[1, 2]", options);

        Assert.IsNull(restored, "A union with no collection arm must skip an array rather than throw.");
    }

    /// <summary>
    ///     A string arm is `string` at runtime, so it always matched; this pins that routing it through the
    ///     nullable-aware helper left that behaviour alone.
    /// </summary>
    [TestMethod]
    public void AStringArmStillReadsABareString()
    {
        GraphPropertyDefaultValue? restored =
            JsonSerializer.Deserialize<GraphPropertyDefaultValue>("\"abc\"", options);

        Assert.IsNotNull(restored);
        Assert.AreEqual("abc", restored.GraphPropertyDefaultValueString);
    }

    /// <summary>
    ///     A slice is a bare number and a range a pair, so the new element type has to write both back the way
    ///     ArcGIS sent them.
    /// </summary>
    [TestMethod]
    public void AnElementUnionWritesEachShapeBackUnchanged()
    {
        Assert.AreEqual("5", JsonSerializer.Serialize(new NumberOrRange(number: 5), options));
        Assert.AreEqual("[-5000,-4000]",
            JsonSerializer.Serialize(new NumberOrRange(range: [-5000, -4000]), options));
    }

    /// <summary>
    ///     A range is a pair. A one-element array is read by ArcGIS as a degenerate range and a three-element one
    ///     as no range at all, so a caller must not be able to build either and write it to the service.
    /// </summary>
    [TestMethod]
    public void ARangeOfAnyOtherLengthIsRejected()
    {
        ArgumentException? thrown = Assert.ThrowsExactly<ArgumentException>(() =>
            _ = new NumberOrRange(range: [-5000]));

        StringAssert.Contains(thrown.Message, "exactly two numbers");
    }


    private sealed class Enclosing
    {
        [System.Text.Json.Serialization.JsonConverter(typeof(UnionConverter<PopupTemplateContent>))]
        public PopupTemplateContent? Content { get; set; }

        public string? Trailing { get; set; }
    }
}