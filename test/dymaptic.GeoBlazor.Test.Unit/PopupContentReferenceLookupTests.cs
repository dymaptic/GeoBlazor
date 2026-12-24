using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Components.Views;
using Microsoft.JSInterop;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A component's own <see cref="DotNetObjectReference" /> rides along on the JSON path only. Content that
///     reaches JavaScript through the protobuf channel, which is how a <see cref="Graphic" />'s popup template
///     travels, carries none, so a <see cref="CustomContent" /> creator written as a C# function had no route back
///     to .NET. The view answers with the reference when JavaScript asks for it by content id.
/// </summary>
[TestClass]
public class PopupContentReferenceLookupTests
{
    [TestMethod]
    public void PopupContentLookupFindsACustomContentInAGraphicsPopupTemplate()
    {
        CustomContent customContent = new();

        PopupTemplate template = new()
        {
            Content = PopupTemplateContent.FromContent(customContent)
        };

        var view = new MapView { Graphics = [new Graphic { PopupTemplate = template }] };

        DotNetObjectReference<MapComponent>? reference = view.GetDotNetPopupContentObjectReference(customContent.Id);

        Assert.IsNotNull(reference, "the creator callback needs the content component's own reference.");
        Assert.AreSame(customContent, reference.Value);
    }

    [TestMethod]
    public void PopupContentLookupAnswersNullForAnUnknownContent()
    {
        Assert.IsNull(new MapView().GetDotNetPopupContentObjectReference(Guid.NewGuid()));
    }

    [TestMethod]
    public void ThePopupTemplateAndActionLookupsStillFindTheirComponents()
    {
        // the three lookups share one walk over the popup templates, so this guards the extraction as much as
        // the two older lookups
        var action = new ActionButton(title: "Zoom");

        PopupTemplate template = new()
        {
            Actions = [action]
        };

        var view = new MapView { Graphics = [new Graphic { PopupTemplate = template }] };

        Assert.AreSame(template, view.GetDotNetPopupTemplateObjectReference(template.Id)?.Value);
        Assert.AreSame(action, view.GetDotNetActionObjectReference(action.Id)?.Value);
    }
}
