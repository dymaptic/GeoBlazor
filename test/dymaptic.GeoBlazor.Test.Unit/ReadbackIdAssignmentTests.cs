using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A generated property getter keeps the Id JavaScript sent with the object it reads back, and falls back to the
///     previous value's Id only when the payload carried none. <see cref="MapComponent.IdAssigned" /> is how it tells
///     the two apart, so it must be true exactly when the payload named an Id, on both read-back paths.
/// </summary>
[TestClass]
public sealed class ReadbackIdAssignmentTests
{
    private static readonly Guid javaScriptId = Guid.Parse("6f1d3c52-8a2e-4b7f-9c41-2d5e8b0a7f13");

    [TestMethod]
    public void JsonPayloadWithAnIdAssignsIt()
    {
        ActionButton? action = JsonSerializer.Deserialize<ActionButton>(
            $$"""{"id":"{{javaScriptId}}","type":"button","title":"Measure"}""",
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(action);
        Assert.IsTrue(action.IdAssigned);
        Assert.AreEqual(javaScriptId, action.Id);
    }

    [TestMethod]
    public void JsonPayloadWithoutAnIdLeavesItUnassigned()
    {
        ActionButton? action = JsonSerializer.Deserialize<ActionButton>(
            """{"type":"button","title":"Measure"}""", GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(action);
        Assert.IsFalse(action.IdAssigned);
    }

    [TestMethod]
    [DataRow("\"Crime_Map_Demo_710\"")]
    [DataRow("12345")]
    [DataRow("null")]
    public void JsonPayloadWithANonGuidIdLeavesItUnassigned(string idJson)
    {
        ActionButton? action = JsonSerializer.Deserialize<ActionButton>(
            $$"""{"id":{{idJson}},"type":"button","title":"Measure"}""",
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(action);
        Assert.IsFalse(action.IdAssigned);
        Assert.AreNotEqual(Guid.Empty, action.Id);
    }

    [TestMethod]
    public void ProtobufPayloadWithAnIdAssignsIt()
    {
        Graphic graphic = ReadGraphic(javaScriptId.ToString());

        Assert.IsTrue(graphic.IdAssigned);
        Assert.AreEqual(javaScriptId, graphic.Id);
    }

    [TestMethod]
    public void ProtobufPayloadWithoutAnIdLeavesItUnassigned()
    {
        // The record used to mint a Guid for a missing Id and assign it, which read as an Id JavaScript had sent
        Graphic graphic = ReadGraphic(null);

        Assert.IsFalse(graphic.IdAssigned);
        Assert.AreNotEqual(Guid.Empty, graphic.Id);
    }

    [TestMethod]
    public void ProtobufActionWithoutAnIdLeavesItUnassigned()
    {
        ActionBaseSerializationRecord record = new(null!, "button", "Measure", null, null, null, null, "measure-this");

        var action = (ActionButton)record.FromSerializationRecord()!;

        Assert.IsFalse(action.IdAssigned);
    }

    [TestMethod]
    public void ANewComponentIsUnassignedUntilItsIdIsSet()
    {
        ActionButton action = new(title: "Measure");

        Assert.IsFalse(action.IdAssigned);

        action.Id = javaScriptId;

        Assert.IsTrue(action.IdAssigned);
    }

    private static Graphic ReadGraphic(string? id)
    {
        GraphicSerializationRecord record = new() { Id = id! };

        return (Graphic)record.FromSerializationRecord()!;
    }
}