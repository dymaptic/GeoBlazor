using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Functions;
using dymaptic.GeoBlazor.Results;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using NSubstitute;
using System.Text;
using System.Text.Json;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     The generated receivers of callbacks that take several data arguments. JavaScript sends the arguments of
///     one invocation as one composite, as a stream when the composite is over the text threshold, so values that
///     are each far under the 32 KiB a Blazor Server hub accepts can still add up past it. These tests drive the
///     real generated <c>OnJs*</c> methods, not the helper they call.
/// </summary>
[TestClass]
public class MultiArgumentCallbackTests
{
    private const int HubReceiveLimit = 32 * 1024;

    [TestMethod]
    public async Task ABasemapFilterGetsItsThreeArgumentsInOrderAndItsResultGoesBackOverTheHubLimit()
    {
        // 12 basemaps, each titled with 4,000 characters: every one is far under the limit, the array is not
        string[] titles = Enumerable.Range(0, 12).Select(i => $"{i:D2}-" + new string((char)('a' + i), 4_000)).ToArray();
        string basemaps = string.Join(',', titles.Select(t => "{\"title\":\"" + t + "\"}"));
        string composite = "{\"item\":{\"title\":\"" + titles[5] + "\"},\"index\":5,\"array\":[" + basemaps + "]}";

        Assert.IsLessThan(HubReceiveLimit, Encoding.UTF8.GetByteCount("{\"title\":\"" + titles[5] + "\"}"));
        Assert.IsGreaterThan(HubReceiveLimit, Encoding.UTF8.GetByteCount(composite));

        Basemap? receivedItem = null;
        int receivedIndex = -1;
        IReadOnlyCollection<Basemap>? receivedArray = null;

        PortalBasemapsSource source = new()
        {
            OnFilterFunction = (item, index, array) =>
            {
                receivedItem = item;
                receivedIndex = index;
                receivedArray = array;

                return Task.FromResult(index == 5);
            }
        };
        source.UpdateGeoBlazorReferences(Substitute.For<IJSObjectReference>(), null, null);

        JSStreamReferenceFactory.CountingStream stream = JSStreamReferenceFactory.CreateCounting(composite);

        bool? result = await source.OnJsFilterFunction(new JsEventArgument(null, stream.Reference));

        Assert.IsTrue(result, "The callback's own result is what JavaScript gets back.");
        Assert.AreEqual(5, receivedIndex);
        Assert.AreEqual(titles[5], receivedItem?.Title);
        Assert.IsNotNull(receivedArray);
        CollectionAssert.AreEqual(titles, receivedArray.Select(b => b.Title).ToArray(),
            "Every member of the array arrives, in the order JavaScript sent them.");
        Assert.AreEqual(1, stream.ReleaseCount, "The composite's stream is released exactly once.");
        Assert.IsNotNull(receivedItem!.CoreJsModule, "The deserialized argument is wired to its module and parent.");
    }

    [TestMethod]
    public async Task ABasemapFilterThatReturnsFalseReturnsFalseNotNull()
    {
        PortalBasemapsSource source = new() { OnFilterFunction = (_, _, _) => Task.FromResult(false) };
        source.UpdateGeoBlazorReferences(Substitute.For<IJSObjectReference>(), null, null);

        bool? result = await source.OnJsFilterFunction(new JsEventArgument(
            "{\"item\":{\"title\":\"x\"},\"index\":0,\"array\":[{\"title\":\"x\"}]}", null));

        Assert.IsFalse(result);
    }

    [TestMethod]
    public async Task SearchSuggestionsGetTheirTermLimitAndOptionsAndReturnTheirResults()
    {
        // the term alone is 20,000 characters, so the composite is over the limit while the other members are tiny
        string term = new('t', 20_000);
        string composite = "{\"suggestTerm\":\"" + term + "\",\"maxSuggestions\":6,\"options\":{}}";
        Assert.IsGreaterThan(HubReceiveLimit - 20_000, Encoding.UTF8.GetByteCount(composite));

        string? receivedTerm = null;
        double? receivedMax = null;
        bool optionsArrived = false;

        LocatorSearchSource source = new()
        {
            OnGetSuggestions = (suggestTerm, maxSuggestions, options) =>
            {
                receivedTerm = suggestTerm;
                receivedMax = maxSuggestions;
                optionsArrived = options is not null;

                return Task.FromResult(new[] { new SuggestResult(null, "first", 0), new SuggestResult(null, "second", 1) });
            }
        };

        SuggestResult[]? results = await source.OnJsGetSuggestions(new JsEventArgument(composite, null));

        Assert.AreEqual(term, receivedTerm);
        Assert.AreEqual(6d, receivedMax);
        Assert.IsTrue(optionsArrived);
        Assert.IsNotNull(results);
        CollectionAssert.AreEqual(new[] { "first", "second" }, results.Select(r => r.Text).ToArray());
    }

    [TestMethod]
    public async Task ADisposedOrUnwiredReceiverReleasesTheStreamAndReturnsNull()
    {
        PortalBasemapsSource unwired = new();
        JSStreamReferenceFactory.CountingStream stream = JSStreamReferenceFactory.CreateCounting("{}");

        Assert.IsNull(await unwired.OnJsFilterFunction(new JsEventArgument(null, stream.Reference)));
        Assert.AreEqual(1, stream.ReleaseCount, "A callback nobody registered must not leak the stream it was sent.");
    }
}
