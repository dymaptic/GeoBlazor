using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Functions;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Round-trips the V4.7 members V5 dropped even though ArcGIS 5.1 still declares them. A member that
///     compiles but cannot cross JSON is not restored: the capability flags and the legend tree arrive from
///     the ArcGIS SDK as JSON, so each test serializes, deserializes, and reads the value back.
/// </summary>
[TestClass]
public sealed class RestoredV47MemberSerializationTests
{
    private static readonly JsonSerializerOptions options = GeoBlazorSerialization.JsonSerializerOptions;

    [TestMethod]
    public void CreateCapabilitiesRoundTripsEnabledAndOwnerAdminPrivileges()
    {
        var capabilities = new CreateCapabilities(
            Attachments: new LayerSupportAttachmentCapabilities(),
            Attributes: true,
            Enabled: true,
            Geometry: false,
            ReliesOnOwnerAdminPrivileges: true);

        CreateCapabilities restored = RoundTrip(capabilities);

        Assert.IsTrue(restored.Enabled);
        Assert.IsTrue(restored.ReliesOnOwnerAdminPrivileges);
    }

    [TestMethod]
    public void DeleteCapabilitiesRoundTripsEnabledAndOwnerAdminPrivileges()
    {
        var capabilities = new DeleteCapabilities(Enabled: true, ReliesOnOwnerAdminPrivileges: true);

        DeleteCapabilities restored = RoundTrip(capabilities);

        Assert.IsTrue(restored.Enabled);
        Assert.IsTrue(restored.ReliesOnOwnerAdminPrivileges);
    }

    [TestMethod]
    public void UpdateCapabilitiesRoundTripsEnabledAndOwnerAdminPrivileges()
    {
        var capabilities = new UpdateCapabilities(
            Attachments: new UpdateAttachmentCapabilities(),
            Attributes: false,
            Enabled: true,
            Geometry: true,
            ReliesOnOwnerAdminPrivileges: true);

        UpdateCapabilities restored = RoundTrip(capabilities);

        Assert.IsTrue(restored.Enabled);
        Assert.IsTrue(restored.ReliesOnOwnerAdminPrivileges);
    }

    [TestMethod]
    public void RelationshipCapabilitiesRoundTripsEnabled()
    {
        RelationshipCapabilities restored = RoundTrip(new RelationshipCapabilities(Enabled: true));

        Assert.IsTrue(restored.Enabled);
    }

    [TestMethod]
    public void EditorEditingCapabilitiesRoundTripsLayerAndOwnerAdminPrivileges()
    {
        var capabilities = new EditorEditingCapabilities(Layer: new SubtypeSublayer())
        {
            ReliesOnOwnerAdminPrivileges = true
        };

        EditorEditingCapabilities restored = RoundTrip(capabilities);

        Assert.IsNotNull(restored.Layer);
        Assert.IsTrue(restored.ReliesOnOwnerAdminPrivileges);
    }

    [TestMethod]
    public void FieldValueFormatFunctionParametersRoundTripsItsInheritedMembers()
    {
        var parameters = new FieldValueFormatFunctionParameters(
            Column: new Column(),
            Feature: new Graphic(),
            Index: 3,
            Value: "abc",
            VirtualIndex: 9,
            Attachments: [new AttachmentInfo(Name: "a.txt")],
            Field: null,
            RelatedRecords: [new RelatedRecordInfo(RelationshipId: 7, Count: 2)]);

        FieldValueFormatFunctionParameters restored = RoundTrip(parameters);

        Assert.AreEqual(9, restored.VirtualIndex);
        Assert.AreEqual("a.txt", restored.Attachments!.Single().Name);
        Assert.AreEqual(7, restored.RelatedRecords!.Single().RelationshipId);
    }

    [TestMethod]
    public void FieldValueFormatFunctionTakesTheEightParametersArcGISPasses()
    {
        string[] parameterNames = typeof(FieldValueFormatFunction).GetMethod("Invoke")!
            .GetParameters()
            .Select(p => char.ToUpperInvariant(p.Name![0]) + p.Name![1..])
            .ToArray();

        CollectionAssert.AreEquivalent(
            new[] { "Attachments", "Column", "Feature", "Field", "Index", "RelatedRecords", "Value", "VirtualIndex" },
            parameterNames);
    }

    [TestMethod]
    public void ActiveLayerInfoRoundTripsItsChildrenTree()
    {
        var info = new ActiveLayerInfo(Title: "root")
        {
            Children = [new ActiveLayerInfo(Title: "child")]
        };

        ActiveLayerInfo restored = RoundTrip(info);

        Assert.AreEqual("root", restored.Title);
        Assert.AreEqual("child", restored.Children!.Single().Title);
    }

    [TestMethod]
    public void RelationshipElementExposesTheLiteralType()
    {
        Assert.AreEqual(FormElementType.Relationship, new RelationshipElement().Type);
    }

    private static T RoundTrip<T>(T value)
    {
        string json = JsonSerializer.Serialize(value, options);

        return JsonSerializer.Deserialize<T>(json, options)!;
    }
}
