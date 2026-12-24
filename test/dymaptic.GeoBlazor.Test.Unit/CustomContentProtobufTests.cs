using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A <see cref="CustomContent" /> declared as a child of a <see cref="PopupTemplate" /> lands in the template's
///     content collection, and the collection converts each element through <see cref="IContent" />. The element
///     lacked the interface, so the conversion threw an <see cref="InvalidCastException" /> as soon as a popup
///     template holding one was serialized, which is the case for every custom-content creator callback.
/// </summary>
[TestClass]
public class CustomContentProtobufTests
{
    [TestMethod]
    public void CustomContentIsPopupContentLikeItsSiblings()
    {
        Assert.IsInstanceOfType<IContent>(new CustomContent());
        Assert.IsInstanceOfType<IContent>(new TextContent());
    }

    [TestMethod]
    public void ACustomContentInAContentCollectionConvertsToItsRecord()
    {
        CustomContent customContent = new();

        PopupTemplateContentSerializationRecord record =
            PopupTemplateContent.FromContent(customContent).ToProtobuf();

        // the collection is lazy, so the conversion only runs, and only throws, once it is enumerated
        ContentSerializationRecord content = record.ContentCollection!.Single();

        Assert.AreEqual(customContent.Id.ToString(), content.Id);
        Assert.AreEqual("custom", content.Type);
    }

    [TestMethod]
    public void ACustomContentSerializesInsideItsPopupTemplate()
    {
        PopupTemplate template = new()
        {
            Content = PopupTemplateContent.FromContent(new CustomContent { Creator = "<i>static</i>" })
        };

        string json = JsonSerializer.Serialize(template.ToProtobuf());

        StringAssert.Contains(json, "custom");
    }
}
