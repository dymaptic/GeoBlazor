using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Events;
using dymaptic.GeoBlazor.Functions;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using NSubstitute;
using System.Globalization;
using System.Reflection;
using System.Text;
using System.Text.Json;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Pins the route a popup function callback takes. ArcGIS holds a title, content, or custom-content creator
///     supplied as a C# function as the union's function arm, and that arm reaches JavaScript as the value
///     <c>true</c>, so JavaScript cannot reach the callback itself; it calls back into
///     <see cref="PopupTemplate.OnJsTitleFunction" />, <see cref="PopupTemplate.OnJsContentFunction" />, or
///     <see cref="CustomContent.OnJsCreatorFunction" /> instead. Each receives the clicked feature as a
///     <see cref="JsEventArgument" />, so a state-sized polygon crosses as a stream instead of overrunning the
///     32 KiB a Blazor Server hub accepts in one message.
/// </summary>
[TestClass]
public class PopupTemplateTitleFunctionTests
{
    private const BindingFlags Declared = BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly;

    // the hub's default MaximumReceiveMessageSize
    private const int HubReceiveLimit = 32 * 1024;

    [TestMethod]
    [DataRow(typeof(PopupTemplate), "OnJsTitleFunction")]
    [DataRow(typeof(PopupTemplate), "OnJsContentFunction")]
    [DataRow(typeof(CustomContent), "OnJsCreatorFunction")]
    public void EachPopupCallbackIsAnInvokableThatTakesTheEventEnvelope(Type owner, string methodName)
    {
        MethodInfo? invokable = owner.GetMethod(methodName, Declared);

        Assert.IsNotNull(invokable, $"Scripts invoke {methodName} for a function arm.");
        Assert.IsNotNull(invokable.GetCustomAttribute<JSInvokableAttribute>(),
            "Without [JSInvokable] the Blazor runtime refuses the call the script makes.");

        ParameterInfo[] parameters = invokable.GetParameters();
        Assert.HasCount(1, parameters, "The callback takes the one envelope JavaScript sends for the invocation.");
        Assert.AreEqual(typeof(JsEventArgument), parameters[0].ParameterType,
            "A bare PopupTemplateCreatorEvent argument carries the whole polygon inline and overruns a Server hub.");
    }

    [TestMethod]
    public void TheApplicationFacingDelegatesStillTakeTheTypedEvent()
    {
        Assert.AreEqual(typeof(PopupTemplateCreatorEvent),
            typeof(PopupTemplateTitleFunction).GetMethod("Invoke")!.GetParameters().Single().ParameterType);
        Assert.AreEqual(typeof(PopupTemplateCreatorEvent),
            typeof(PopupTemplateContentFunction).GetMethod("Invoke")!.GetParameters().Single().ParameterType);
        Assert.AreEqual(typeof(PopupTemplateCreatorEvent),
            typeof(PopupTemplateContentCreatorFunction).GetMethod("Invoke")!.GetParameters().Single().ParameterType);
    }

    [TestMethod]
    public async Task TitleFunctionReceivesTheEventAndItsTextIsWhatArcGISGets()
    {
        PopupTemplateCreatorEvent? received = null;

        PopupTemplate template = new()
        {
            Title = PopupTemplateTitle.FromFunction(@event =>
            {
                received = @event;

                return Task.FromResult<IPopupTemplateTitleFunctionValue>(
                    new PopupTemplateTitleResolved("Population in Los Angeles County"));
            })
        };

        IPopupTemplateTitleFunctionValue? resolved =
            await template.OnJsTitleFunction(TextArgument(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 4)));

        Assert.IsNotNull(received, "The invokable must hand JavaScript's event to the title function.");
        Assert.IsNotNull(resolved, "A title function that returns a value must reach ArcGIS as that value.");
        Assert.AreEqual("Population in Los Angeles County",
            Assert.IsInstanceOfType<PopupTemplateTitleResolved>(resolved).Text);
        // ArcGIS takes a bare string for `title`, so the value has to cross as one rather than as a wrapper
        // object carrying the text.
        Assert.AreEqual("\"Population in Los Angeles County\"", JsonSerializer.Serialize(resolved));
    }

    [TestMethod]
    public async Task ATitleWithoutAFunctionAnswersNullAndReleasesTheStream()
    {
        PopupTemplate template = new()
        {
            // the generated implicit conversion from string builds the resolved arm
            Title = "Population in {NAME} County"
        };
        TrackingStream tracking = StreamArgument(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 4));

        Assert.IsNull(await template.OnJsTitleFunction(tracking.Argument),
            "The invokable serves the function arm only.");
        Assert.AreEqual(1, tracking.DisposeCount,
            "An unread stream stays in the browser until it is released, so a skipped callback must release it.");
    }

    [TestMethod]
    public async Task ADisposedTemplateSkipsTheCallbackAndReleasesTheStream()
    {
        int calls = 0;

        PopupTemplate template = new()
        {
            Title = PopupTemplateTitle.FromFunction(_ =>
            {
                calls++;

                return Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved("never"));
            })
        };
        await template.DisposeAsync();
        TrackingStream tracking = StreamArgument(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 4));

        Assert.IsNull(await template.OnJsTitleFunction(tracking.Argument));
        Assert.AreEqual(0, calls);
        Assert.AreEqual(1, tracking.DisposeCount);
    }

    [TestMethod]
    [DataRow(false)]
    [DataRow(true)]
    public async Task TheLargePolygonReachesTheTitleFunctionIntactOnEitherArm(bool streamed)
    {
        PopupTemplateCreatorEvent? received = null;
        PopupTemplate template = TemplateWithModule();
        template.Title = PopupTemplateTitle.FromFunction(@event =>
        {
            received = @event;

            return Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved("State"));
        });
        string json = PopupFixture.EventJson(PopupFixture.LargeRingCount, PopupFixture.LargePointsPerRing);
        Assert.IsGreaterThan(HubReceiveLimit, Encoding.UTF8.GetByteCount(json),
            "the fixture must be larger than the hub accepts, or the test proves nothing");

        await template.OnJsTitleFunction(streamed ? StreamArgument(json).Argument : TextArgument(json));

        PopupFixture.AssertLargeEventIntact(received);
        Assert.AreSame(template, received!.Graphic.Parent,
            "The graphic must be restored to its owner so an operation that needs the view can run.");
        Assert.IsNotNull(received.Graphic.CoreJsModule, "The graphic must be restored to the library module.");
    }

    [TestMethod]
    public async Task AMissingGraphicStillReachesTheCallbackWithoutRestoringAnything()
    {
        PopupTemplateCreatorEvent? received = null;
        PopupTemplate template = new()
        {
            Title = PopupTemplateTitle.FromFunction(@event =>
            {
                received = @event;

                return Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved("none"));
            })
        };

        IPopupTemplateTitleFunctionValue? resolved = await template.OnJsTitleFunction(TextArgument("{}"));

        Assert.IsNotNull(received, "ArcGIS can call a function with no graphic; the callback decides what to do.");
        Assert.IsNull(received.Graphic);
        Assert.IsNotNull(resolved);
    }

    [TestMethod]
    public async Task ANullPayloadSkipsTheCallback()
    {
        int calls = 0;
        PopupTemplate template = new()
        {
            Title = PopupTemplateTitle.FromFunction(_ =>
            {
                calls++;

                return Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved("never"));
            })
        };

        Assert.IsNull(await template.OnJsTitleFunction(TextArgument("null")));
        Assert.IsNull(await template.OnJsTitleFunction(new JsEventArgument(null, null)));
        Assert.AreEqual(0, calls, "A payload that is null has no event to give the application's function.");
    }

    [TestMethod]
    public async Task AMalformedTextPayloadFailsTheCall()
    {
        PopupTemplate template = new()
        {
            Title = PopupTemplateTitle.FromFunction(_ =>
                Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved("never")))
        };

        await Assert.ThrowsAsync<JsonException>(async () =>
            await template.OnJsTitleFunction(TextArgument("{\"graphic\":")));
    }

    [TestMethod]
    public async Task AMalformedStreamedPayloadFailsTheCallAndStillReleasesTheStream()
    {
        PopupTemplate template = new()
        {
            Title = PopupTemplateTitle.FromFunction(_ =>
                Task.FromResult<IPopupTemplateTitleFunctionValue>(new PopupTemplateTitleResolved("never")))
        };
        TrackingStream tracking = StreamArgument("{\"graphic\":");

        await Assert.ThrowsAsync<JsonException>(async () => await template.OnJsTitleFunction(tracking.Argument));
        Assert.AreEqual(1, tracking.DisposeCount, "A read that fails must still release the stream, once.");
    }

    [TestMethod]
    public async Task ContentFunctionResultsCrossAsTheirArmsValue()
    {
        PopupTemplate template = TemplateWithModule();
        PopupTemplateCreatorEvent? received = null;
        template.Content = PopupTemplateContent.FromFunction(@event =>
        {
            received = @event;

            return Task.FromResult<IPopupTemplateContentFunctionValue>(
                new PopupTemplateContentResolved(popupTemplateContentResolvedContentCollection:
                    [new TextContent("A state"), new TextContent("Alaska")]));
        });
        string json = PopupFixture.EventJson(PopupFixture.LargeRingCount, PopupFixture.LargePointsPerRing);

        IPopupTemplateContentFunctionValue? resolved = await template.OnJsContentFunction(StreamArgument(json).Argument);

        PopupFixture.AssertLargeEventIntact(received);
        PopupTemplateContentResolved content = Assert.IsInstanceOfType<PopupTemplateContentResolved>(resolved);
        Assert.HasCount(2, content.PopupTemplateContentResolvedContentCollection!, "The content array is what ArcGIS renders.");
        Assert.AreEqual("Alaska", Assert.IsInstanceOfType<TextContent>(content.PopupTemplateContentResolvedContentCollection![1]).Text);
    }

    [TestMethod]
    public async Task ContentFunctionTextResultCrossesAsTheText()
    {
        PopupTemplate template = new()
        {
            Content = PopupTemplateContent.FromFunction(_ =>
                Task.FromResult<IPopupTemplateContentFunctionValue>(new PopupTemplateContentResolved(popupTemplateContentResolvedString: "<b>text</b>")))
        };

        IPopupTemplateContentFunctionValue? resolved = await template.OnJsContentFunction(
            TextArgument(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 4)));

        // JSON escapes the angle brackets, so compare the decoded text; what matters is that it is a bare string
        string wire = JsonSerializer.Serialize(resolved, GeoBlazorSerialization.JsonSerializerOptions);
        Assert.AreEqual("<b>text</b>", JsonSerializer.Deserialize<string>(wire),
            "ArcGIS takes a bare string for content, so the text must not be wrapped in an object.");
    }

    [TestMethod]
    public async Task ContentWithoutAFunctionAnswersNullAndReleasesTheStream()
    {
        PopupTemplate template = new() { Content = PopupTemplateContent.FromText("plain") };
        TrackingStream tracking = StreamArgument(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 4));

        Assert.IsNull(await template.OnJsContentFunction(tracking.Argument));
        Assert.AreEqual(1, tracking.DisposeCount);
    }

    [TestMethod]
    [DataRow(false)]
    [DataRow(true)]
    public async Task CreatorFunctionReceivesTheLargePolygonAndItsStringIsWhatArcGISGets(bool streamed)
    {
        PopupTemplateCreatorEvent? received = null;
        CustomContent content = new()
        {
            CoreJsModule = Substitute.For<IJSObjectReference>(),
            Creator = new PopupTemplateContentCreator(
                onPopupTemplateContentCreatorPopupTemplateContentCreatorFunction: @event =>
                {
                    received = @event;

                    return Task.FromResult<IPopupTemplateContentCreatorFunctionValue>(
                        (PopupTemplateContentCreated)"<b>43 schools</b>");
                })
        };
        string json = PopupFixture.EventJson(PopupFixture.LargeRingCount, PopupFixture.LargePointsPerRing);

        IPopupTemplateContentCreatorFunctionValue? created =
            await content.OnJsCreatorFunction(streamed ? StreamArgument(json).Argument : TextArgument(json));

        PopupFixture.AssertLargeEventIntact(received);
        Assert.AreSame(content, received!.Graphic.Parent);
        Assert.AreEqual("<b>43 schools</b>", Assert.IsInstanceOfType<PopupTemplateContentCreated>(created).PopupTemplateContentCreatedString);
    }

    [TestMethod]
    public async Task CreatorWithoutAFunctionAnswersNullAndReleasesTheStream()
    {
        CustomContent content = new() { Creator = "<i>static</i>" };
        TrackingStream tracking = StreamArgument(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 4));

        Assert.IsNull(await content.OnJsCreatorFunction(tracking.Argument));
        Assert.AreEqual(1, tracking.DisposeCount);
    }

    [TestMethod]
    public void TheWireFixtureForTheLargePolygonIsOverTheHubLimitAsText()
    {
        Assert.IsGreaterThan(HubReceiveLimit,
            Encoding.UTF8.GetByteCount(PopupFixture.EventJson(PopupFixture.LargeRingCount,
                PopupFixture.LargePointsPerRing)));
        Assert.IsLessThan(HubReceiveLimit,
            Encoding.UTF8.GetByteCount(PopupFixture.EventJson(ringCount: 1, pointsPerRing: 20)),
            "The small control has to fit in one message.");
    }

    private static PopupTemplate TemplateWithModule()
    {
        return new PopupTemplate { CoreJsModule = Substitute.For<IJSObjectReference>() };
    }

    private static JsEventArgument TextArgument(string json)
    {
        return new JsEventArgument(json, null);
    }

    private static TrackingStream StreamArgument(string json)
    {
        JSStreamReferenceFactory.CountingStream counting = JSStreamReferenceFactory.CreateCounting(json);

        return new TrackingStream(new JsEventArgument(null, counting.Reference), counting);
    }

    private sealed record TrackingStream(JsEventArgument Argument, JSStreamReferenceFactory.CountingStream Counting)
    {
        public int DisposeCount => Counting.ReleaseCount;
    }
}
