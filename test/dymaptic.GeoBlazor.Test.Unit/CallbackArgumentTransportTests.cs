using dymaptic.GeoBlazor.Serialization;
using System.Text;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     What a generated function-property callback receives: the arguments of one invocation as plain
///     <c>JSON.stringify</c> text, or a stream over it. A top-level string must keep its quotes and escapes, and
///     several arguments must arrive in one composite whose members keep their names.
/// </summary>
[TestClass]
public class CallbackArgumentTransportTests
{
    private sealed record Composite(string Name, int Index, double? Optional, List<string>? Items);

    [TestMethod]
    public async Task ASingleStringKeepsItsQuotesAndEscapes()
    {
        string text = "say \"hi\" \\ and <b>bold</b>";
        JsEventArgument argument = new(System.Text.Json.JsonSerializer.Serialize(text), null);

        Assert.AreEqual(text, await argument.ReadValueAsync<string>());
    }

    [TestMethod]
    public async Task AnEmptyStringArgumentIsAnEmptyStringNotNull()
    {
        JsEventArgument argument = new("\"\"", null);

        Assert.AreEqual(string.Empty, await argument.ReadValueAsync<string>());
    }

    [TestMethod]
    [DataRow("null")]
    [DataRow("")]
    [DataRow(null)]
    public async Task AnAbsentValueReadsAsTheDefault(string? text)
    {
        JsEventArgument argument = new(text, null);

        Assert.IsNull(await argument.ReadValueAsync<string>());
        Assert.AreEqual(0, await argument.ReadValueAsync<int>());
    }

    [TestMethod]
    public async Task SeveralArgumentsArriveInOneCompositeWithTheirNamesAndOrder()
    {
        JsEventArgument argument = new(
            "{\"name\":\"first\",\"index\":7,\"items\":[\"a\",\"b\"]}", null);

        Composite? composite = await argument.ReadValueAsync<Composite>();

        Assert.IsNotNull(composite);
        Assert.AreEqual("first", composite.Name);
        Assert.AreEqual(7, composite.Index);
        Assert.IsNull(composite.Optional, "A member JavaScript left out reads as its default.");
        CollectionAssert.AreEqual(new[] { "a", "b" }, composite.Items!.ToArray());
    }

    [TestMethod]
    public async Task TwoSmallArgumentsThatAddUpPastTheLimitCrossAsOneStreamAndKeepTheirContent()
    {
        // each argument alone is under 32 KiB; together they are not
        string left = new('l', 20_000);
        string right = new('r', 20_000);
        string json = System.Text.Json.JsonSerializer.Serialize(new Composite(left, 1, 2.5, [right]));
        Assert.IsGreaterThan(32 * 1024, Encoding.UTF8.GetByteCount(json));

        JSStreamReferenceFactory.CountingStream stream = JSStreamReferenceFactory.CreateCounting(json);
        JsEventArgument argument = new(null, stream.Reference);

        Composite? composite = await argument.ReadValueAsync<Composite>();

        Assert.IsNotNull(composite);
        Assert.AreEqual(left, composite.Name);
        Assert.AreEqual(right, composite.Items![0]);
        Assert.AreEqual(2.5, composite.Optional);
        Assert.AreEqual(1, stream.ReleaseCount, "Reading releases the stream once.");
    }

    [TestMethod]
    public async Task EachMemberOfTheCompositeReadsByNameAndAnOmittedOneIsTheDefault()
    {
        JsEventArgument argument = new(
            "{\"name\":\"say \\\"hi\\\"\",\"index\":7,\"items\":[\"a\"],\"gone\":null}", null);

        System.Text.Json.JsonElement arguments = await argument.ReadValueAsync<System.Text.Json.JsonElement>();

        Assert.AreEqual(System.Text.Json.JsonValueKind.Object, arguments.ValueKind);
        Assert.AreEqual("say \"hi\"", arguments.ReadCallbackMember<string>("name"));
        Assert.AreEqual(7, arguments.ReadCallbackMember<int>("index"));
        Assert.AreEqual("a", arguments.ReadCallbackMember<List<string>>("items")![0]);
        Assert.IsNull(arguments.ReadCallbackMember<string>("gone"));
        Assert.IsNull(arguments.ReadCallbackMember<string>("absent"));
        Assert.IsNull(arguments.ReadCallbackMember<double?>("absent"));
    }

    [TestMethod]
    public async Task ANullCompositeIsNotAnObject()
    {
        JsEventArgument argument = new("null", null);

        System.Text.Json.JsonElement arguments = await argument.ReadValueAsync<System.Text.Json.JsonElement>();

        Assert.AreNotEqual(System.Text.Json.JsonValueKind.Object, arguments.ValueKind);
    }
}
