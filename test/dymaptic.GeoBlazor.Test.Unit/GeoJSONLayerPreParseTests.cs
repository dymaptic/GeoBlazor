using Bunit;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Exceptions;
using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Settings;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.JSInterop;
using System.Net;
using System.Text;
using System.Text.Json;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A <see cref="GeoJSONLayer"/> used to download and parse its whole source in .NET whenever it had a
///     <see cref="GeoJSONLayer.Url"/>, even though the ArcGIS layer loads that URL itself and GeoBlazor never sent
///     the parsed graphics to JavaScript. The Samples /clustering page paid 8 MB of download plus 10,380 graphics
///     for nothing, which froze the WebAssembly main thread for 30 seconds and added a 24 MB SignalR frame in
///     Server mode.
/// </summary>
/// <remarks>
///     The automatic pre-parse now runs only when it changes what ArcGIS renders, so these tests pin both halves:
///     the work it no longer does for a URL-only layer that markup renders, and the work it must keep doing for a
///     styled layer, for <see cref="GeoJSONLayer.SourceJSON"/> supplied with no URL, and for an explicit
///     <see cref="GeoJSONLayer.ParseJSON()"/> call.
/// </remarks>
[TestClass]
public sealed class GeoJSONLayerPreParseTests
{
    [TestMethod]
    public void UrlWithoutApplyStylesIsNotDownloadedWhenRendered()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        using BunitContext context = new();
        context.JSInterop.Mode = JSRuntimeMode.Loose;
        context.Services.AddSingleton(new JsModuleManager());
        context.Services.AddSingleton(new HttpClient(handler));
        context.SetRendererInfo(new RendererInfo("Server", true));

        IRenderedComponent<GeoJSONLayer> layer = context.Render<GeoJSONLayer>(parameters => parameters
            .Add(p => p.Url, "https://example.com/feed.geojson"));

        Assert.AreEqual(0, handler.Requests, "The ArcGIS layer loads the URL itself, so downloading it here is waste.");
        Assert.IsEmpty(layer.Instance.Features, "Features must stay empty when the automatic parse is skipped.");
        Assert.IsNull(layer.Instance.ObjectIdField, "A skipped parse must not force the object id field to __ObjectID.");
    }

    [TestMethod]
    public void RenderedStyledLayerStillParses()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        using BunitContext context = new();
        context.JSInterop.Mode = JSRuntimeMode.Loose;
        context.Services.AddSingleton(new JsModuleManager());
        context.Services.AddSingleton(new HttpClient(handler));
        context.SetRendererInfo(new RendererInfo("Server", true));

        IRenderedComponent<GeoJSONLayer> layer = context.Render<GeoJSONLayer>(parameters => parameters
            .Add(p => p.Url, "https://example.com/feed.geojson")
            .Add(p => p.ApplyStyles, true));

        Assert.AreEqual(1, handler.Requests, "GeoBlazor owns the styling, so it has to build the graphics.");
        Assert.HasCount(2, layer.Instance.Features);
    }

    [TestMethod]
    public void RenderedUrlOnlyLayerWithStyleInformationDoesNotThrow()
    {
        CountingHandler handler = new(StyledPointCollectionJson);
        using BunitContext context = new();
        context.JSInterop.Mode = JSRuntimeMode.Loose;
        context.Services.AddSingleton(new JsModuleManager());
        context.Services.AddSingleton(new HttpClient(handler));
        context.SetRendererInfo(new RendererInfo("Server", true));

        // The render performs the automatic parse, which the gate skips for a URL-only layer. The style check lives
        // inside that parse, so this layer renders on ArcGIS's default styling instead of raising the guard.
        context.Render<GeoJSONLayer>(parameters => parameters
            .Add(p => p.Url, "https://example.com/feed.geojson"));

        Assert.AreEqual(0, handler.Requests);
    }

    [TestMethod]
    public async Task ExplicitParseJSONOfAUrlLayerStillDownloadsAndParses()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        GeoJSONLayer layer = new()
        {
            Url = "https://example.com/feed.geojson",
            HttpClient = new HttpClient(handler)
        };

        // The gate belongs to the automatic calls, so a caller that asks for the parse still gets its results.
        await layer.ParseJSON();

        Assert.AreEqual(1, handler.Requests);
        Assert.HasCount(2, layer.Features);
        Assert.AreEqual("__ObjectID", layer.ObjectIdField);
    }

    [TestMethod]
    public async Task UrlWithApplyStylesIsStillParsedInDotNet()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        GeoJSONLayer layer = new()
        {
            Url = "https://example.com/feed.geojson",
            ApplyStyles = true,
            HttpClient = new HttpClient(handler)
        };

        await layer.ParseJSON();

        Assert.AreEqual(1, handler.Requests);
        Assert.HasCount(2, layer.Features, "GeoBlazor owns the styling, so it has to build the graphics.");
        Assert.AreEqual("__ObjectID", layer.ObjectIdField);
    }

    [TestMethod]
    public async Task SourceJSONWithoutUrlIsParsedWithoutAnyDownload()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        GeoJSONLayer layer = new()
        {
            SourceJSON = TwoPointCollectionJson,
            HttpClient = new HttpClient(handler)
        };

        await layer.ParseJSON();

        Assert.AreEqual(0, handler.Requests, "The content was supplied, so there is nothing to download.");
        Assert.HasCount(2, layer.Features);
    }

    [TestMethod]
    public async Task PrerenderPassDoesNotDownloadOrParse()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        await using ServiceProvider services = new ServiceCollection()
            .AddSingleton<IJSRuntime>(new FakeJsRuntime())
            .AddSingleton(new JsModuleManager())
            .AddSingleton(new HttpClient(handler))
            .BuildServiceProvider();
        await using HtmlRenderer renderer = new(services, NullLoggerFactory.Instance);

        // HtmlRenderer is a non-interactive renderer, which is what a prerendered component runs on. ApplyStyles and
        // a Url is the case that still parses once interactive, so a download here would be the discarded pass.
        await renderer.Dispatcher.InvokeAsync(async () =>
            await renderer.RenderComponentAsync<GeoJSONLayer>(ParameterView.FromDictionary(
                new Dictionary<string, object?>
                {
                    [nameof(GeoJSONLayer.Url)] = "https://example.com/feed.geojson",
                    [nameof(GeoJSONLayer.ApplyStyles)] = true
                })));

        Assert.AreEqual(0, handler.Requests, "The prerender pass is discarded, so its parse is a second download.");
    }

    [TestMethod]
    public async Task ParsingTwiceDownloadsOnce()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        GeoJSONLayer layer = new()
        {
            Url = "https://example.com/feed.geojson",
            ApplyStyles = true,
            HttpClient = new HttpClient(handler)
        };

        await layer.ParseJSON();
        await layer.ParseJSON();

        Assert.AreEqual(1, handler.Requests);
    }

    [TestMethod]
    public async Task StyleInformationWithoutApplyStylesStillThrowsWhenTheParseRuns()
    {
        GeoJSONLayer layer = new()
        {
            SourceJSON = """
                         {
                           "type": "FeatureCollection",
                           "features": [
                             {
                               "type": "Feature",
                               "geometry": { "type": "Point", "coordinates": [-122.3, 47.6] },
                               "properties": { "marker-color": "#ff0000" }
                             }
                           ]
                         }
                         """
        };

        await Assert.ThrowsExactlyAsync<GeoJSONLayerException>(() => layer.ParseJSON());
    }

    [TestMethod]
    public void SourceJSONIsNotSerializedWhenTheLayerHasAUrl()
    {
        GeoJSONLayer layer = new()
        {
            Url = "https://example.com/feed.geojson",
            SourceJSON = TwoPointCollectionJson
        };

        string json = JsonSerializer.Serialize(layer, GeoBlazorSerialization.JsonSerializerOptions);

        Assert.DoesNotContain("\"sourceJSON\"", json, "A layer with a URL ships the whole file for nothing.");
        StringAssert.Contains(json, "\"url\":\"https://example.com/feed.geojson\"");
    }

    [TestMethod]
    public void SourceJSONIsSerializedWhenTheLayerHasNoUrl()
    {
        GeoJSONLayer layer = new() { SourceJSON = TwoPointCollectionJson };

        string json = JsonSerializer.Serialize(layer, GeoBlazorSerialization.JsonSerializerOptions);

        StringAssert.Contains(json, "\"sourceJSON\":",
            "The JavaScript builds its blob URL from sourceJSON, so a URL-less layer has to send it.");
    }

    [TestMethod]
    public async Task LoadOfAUrlOnlyLayerDoesNotDownload()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        GeoJSONLayer layer = new()
        {
            Url = "https://example.com/feed.geojson",
            HttpClient = new HttpClient(handler)
        };

        // Load() is the automatic path for a layer built in code. Reaching base.Load() without a JsRuntime throws,
        // and that throw is what proves the gate let the call through to the base implementation.
        await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => layer.Load());

        Assert.AreEqual(0, handler.Requests, "A code-built URL-only layer owes no .NET download either.");
        Assert.IsEmpty(layer.Features);
    }

    [TestMethod]
    public async Task LoadOfAStyledLayerStillDownloads()
    {
        CountingHandler handler = new(TwoPointCollectionJson);
        GeoJSONLayer layer = new()
        {
            Url = "https://example.com/feed.geojson",
            ApplyStyles = true,
            HttpClient = new HttpClient(handler)
        };

        await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => layer.Load());

        Assert.AreEqual(1, handler.Requests, "GeoBlazor owns the styling, so Load() still parses.");
        Assert.HasCount(2, layer.Features);
    }

    [TestMethod]
    public void SourceJSONSurvivesASerializerRoundTrip()
    {
        GeoJSONLayer layer = new() { SourceJSON = TwoPointCollectionJson };
        string json = JsonSerializer.Serialize(layer, GeoBlazorSerialization.JsonSerializerOptions);

        GeoJSONLayer roundTripped = JsonSerializer.Deserialize<GeoJSONLayer>(json,
            GeoBlazorSerialization.JsonSerializerOptions)!;

        Assert.AreEqual(TwoPointCollectionJson, roundTripped.SourceJSON);
    }

    private const string StyledPointCollectionJson = """
                                                       {
                                                         "type": "FeatureCollection",
                                                         "features": [
                                                           {
                                                             "type": "Feature",
                                                             "geometry": { "type": "Point", "coordinates": [-122.3, 47.6] },
                                                             "properties": { "marker-color": "#ff0000" }
                                                           }
                                                         ]
                                                       }
                                                       """;

    private const string TwoPointCollectionJson = """
                                                  {
                                                    "type": "FeatureCollection",
                                                    "features": [
                                                      {
                                                        "type": "Feature",
                                                        "geometry": { "type": "Point", "coordinates": [-122.3, 47.6] },
                                                        "properties": { "name": "First" }
                                                      },
                                                      {
                                                        "type": "Feature",
                                                        "geometry": { "type": "Point", "coordinates": [-122.4, 47.7] },
                                                        "properties": { "name": "Second" }
                                                      }
                                                    ]
                                                  }
                                                  """;

    private sealed class CountingHandler(string content) : HttpMessageHandler
    {
        public int Requests { get; private set; }

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request,
            CancellationToken cancellationToken)
        {
            Requests++;

            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent(content, Encoding.UTF8, "application/json")
            });
        }
    }
}
