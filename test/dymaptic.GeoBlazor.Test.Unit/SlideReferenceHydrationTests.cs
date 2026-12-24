using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.JSInterop;
using NSubstitute;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <see cref="Slide.ApplyTo" /> and <see cref="Slide.UpdateFrom" /> return a brand new <see cref="Slide" />
///     deserialized straight out of JavaScript, so its nested <c>Basemap</c>, <c>TimeExtent</c> and
///     <c>Viewpoint</c> start with no JS module references. Until those were hydrated, the first call on
///     <c>result.Viewpoint</c> silently fell back to the deserialized local value instead of reaching
///     JavaScript - a getter would return null rather than fail loudly.
/// </summary>
/// <remarks>
///     The JS boundary is substituted rather than driven through a browser: no public GeoBlazor API builds the
///     JS-side component a real <see cref="Slide" /> needs (<c>buildJsSlide</c> only runs from
///     <c>buildJsPresentation</c>, which nothing calls), so these two methods cannot currently be reached from
///     a rendered map at all. What is under test here is purely the C#-side reference propagation.
/// </remarks>
[TestClass]
public sealed class SlideReferenceHydrationTests
{
    [TestMethod]
    public async Task UpdateFromHydratesNestedComponentsOnTheResult()
    {
        SlideHarness harness = new();
        Slide slide = harness.CreateSlide();

        Slide? result = await slide.UpdateFrom(new SceneView());

        harness.AssertNestedComponentsAreHydrated(result);
    }

    [TestMethod]
    public async Task ApplyToHydratesNestedComponentsOnTheResult()
    {
        SlideHarness harness = new();
        Slide slide = harness.CreateSlide();

        Slide? result = await slide.ApplyTo(new SceneView());

        harness.AssertNestedComponentsAreHydrated(result);
    }

    /// <summary>
    ///     The hydrated references have to be usable, not merely non-null: a getter on the returned
    ///     <see cref="Viewpoint" /> must reach JavaScript. Without <c>CoreJsModule</c>, <c>GetCamera</c> returns
    ///     the deserialized local value and never calls out at all.
    /// </summary>
    [TestMethod]
    public async Task ViewpointReturnedByUpdateFromCanCallIntoJavaScript()
    {
        SlideHarness harness = new();
        Slide slide = harness.CreateSlide();

        Slide? result = await slide.UpdateFrom(new SceneView());

        Assert.IsNotNull(result?.Viewpoint);

        Camera? camera = await result.Viewpoint.GetCamera();

        Assert.IsNotNull(camera, "GetCamera did not reach JavaScript, so the Viewpoint was never hydrated.");
        Assert.AreEqual(harness.CameraFromJs.Tilt, camera.Tilt);
    }

    /// <summary>
    ///     Outside Blazor Server the text path hands JavaScript the WebAssembly threshold, not the Server one.
    /// </summary>
    [TestMethod]
    public async Task WebAssemblyReturnsAskForTheWebAssemblyTextThreshold()
    {
        SlideHarness harness = new();
        Slide slide = harness.CreateSlide();

        await slide.UpdateFrom(new SceneView());

        Assert.AreNotEqual(0, harness.TextThresholds.Count);
        CollectionAssert.AreEqual(Enumerable.Repeat<long?>(JsSyncManager.TextReturnThreshold,
            harness.TextThresholds.Count).ToList(), harness.TextThresholds);
    }

    /// <summary>
    ///     Stands in for the JS side of a <see cref="Slide" /> round trip: the core module hands back a
    ///     component reference for any GeoBlazor id, and that reference answers every serialized method call
    ///     with a canned result.
    /// </summary>
    private sealed class SlideHarness
    {
        public SlideHarness()
        {
            SlideFromJs = new Slide(Basemap: new Basemap(),
                TimeExtent: new TimeExtent(),
                Viewpoint: new Viewpoint());

            CoreJsModule.InvokeAsync<IJSObjectReference?>("getJsComponent",
                    Arg.Any<CancellationToken>(), Arg.Any<object?[]?>())
                .Returns(new ValueTask<IJSObjectReference?>(JsComponent));

            // ApplyTo wraps its call in an abort signal before it reaches the component.
            CoreJsModule.InvokeAsync<AbortManagerResult>("createAbortControllerAndSignal",
                    Arg.Any<CancellationToken>(), Arg.Any<object?[]?>())
                .Returns(new ValueTask<AbortManagerResult>(
                    new AbortManagerResult(Substitute.For<IJSObjectReference>(),
                        Substitute.For<IJSObjectReference>())));

            // Only the text-return call is answered, the route every JSON return takes. BlazorEnvironment.IsServer
            // is false here, the WebAssembly condition, which once took a raw InvokeAsync<T> path that deserialized
            // without GeoBlazor's converters and failed in the browser; going back to that path, or to a stream for
            // these small payloads, leaves these calls unanswered and the tests fail.
            JsComponent.InvokeAsync<SerializedReturn?>("invokeSerializedMethodForText",
                    Arg.Any<CancellationToken>(), Arg.Any<object?[]?>())
                .Returns(call =>
                {
                    object?[]? args = call.ArgAt<object?[]?>(2);
                    TextThresholds.Add(args is [_, _, long threshold, ..] ? threshold : null);
                    bool cameraRequested = args is [string methodName, ..]
                        && methodName.Contains("camera", StringComparison.OrdinalIgnoreCase);
                    string payload = cameraRequested
                        ? JsonSerializer.Serialize(CameraFromJs, GeoBlazorSerialization.JsonSerializerOptions)
                        : JsonSerializer.Serialize(SlideFromJs, GeoBlazorSerialization.JsonSerializerOptions);

                    return new ValueTask<SerializedReturn?>(new SerializedReturn(payload, null));
                });
        }

        /// <summary>
        ///     The text threshold each call handed JavaScript, or null when the argument was missing or mistyped.
        /// </summary>
        public List<long?> TextThresholds { get; } = [];

        public IJSObjectReference CoreJsModule { get; } = Substitute.For<IJSObjectReference>();
        public IJSObjectReference JsComponent { get; } = Substitute.For<IJSObjectReference>();
        public Camera CameraFromJs { get; } = new(tilt: 63.65);
        public Slide SlideFromJs { get; }

        /// <summary>
        ///     A slide as a consumer would hold it: already wired to the JS modules, unlike the result it gets
        ///     back from a capture call.
        /// </summary>
        public Slide CreateSlide()
        {
            return new Slide
            {
                CoreJsModule = CoreJsModule
            };
        }

        public void AssertNestedComponentsAreHydrated(Slide? result)
        {
            // The result is deserialized from the JavaScript payload, so it is a new instance, not SlideFromJs.
            Assert.IsNotNull(result);

            Assert.IsNotNull(result.Basemap);
            Assert.AreSame(CoreJsModule, result.Basemap.CoreJsModule, "Basemap.CoreJsModule was not set.");

            Assert.IsNotNull(result.TimeExtent);
            Assert.AreSame(CoreJsModule, result.TimeExtent.CoreJsModule, "TimeExtent.CoreJsModule was not set.");

            Assert.IsNotNull(result.Viewpoint);
            Assert.AreSame(CoreJsModule, result.Viewpoint.CoreJsModule, "Viewpoint.CoreJsModule was not set.");
        }
    }
}