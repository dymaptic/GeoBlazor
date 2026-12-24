using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Symbols;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Events;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Settings;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Rendering;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components.Web.HtmlRendering;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.JSInterop;
using System.Reflection;
using System.Text.Json;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Renders the two authoring styles statically, which runs initialization and registration but no JavaScript,
///     and checks what markup and registrations each style produces.
/// </summary>
[TestClass]
public class MapRootRenderingTests
{
    private static readonly JsonSerializerOptions camelCase = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };

    [TestMethod]
    public async Task ATopLevelMapRendersExactlyOneElementKeyedOnItsViewId()
    {
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, c => map = c));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-map"), rendered.Html);
        Assert.IsTrue(IsRoot(map!));
        Assert.AreNotEqual(map!.Id, map.ViewId, "The element and view must not share the map object's id.");
        StringAssert.Contains(rendered.Html, $"id=\"map-container-{map.ViewId}\"");
        Assert.AreEqual(map, map.Map, "A top-level Map is its own document.");
    }

    [TestMethod]
    public async Task AMapInsideAMapViewRendersExactlyOneElementKeyedOnTheViewsId()
    {
        MapView? view = null;
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, m => map = m)));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-map"), rendered.Html);
        Assert.IsFalse(IsRoot(map!));
        StringAssert.Contains(rendered.Html, $"id=\"map-container-{view!.Id}\"");
        Assert.AreEqual(view.ViewId, map!.ViewId);
        Assert.AreEqual(map, view.Map);
    }

    [TestMethod]
    public async Task ASceneViewHostsANestedMapWithoutASecondElement()
    {
        await using Rendered rendered = await Render(b => Component<SceneView>(b, _ => { },
            child: c => Component<Map>(c, _ => { })));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-scene"), rendered.Html);
        Assert.AreEqual(0, CountOf(rendered.Html, "<arcgis-map"), rendered.Html);
    }

    [TestMethod]
    public async Task ATopLevelSceneRendersExactlyOneSceneElementKeyedOnItsViewId()
    {
        Scene? scene = null;

        await using Rendered rendered = await Render(b => Component<Scene>(b, c => scene = c));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-scene"), rendered.Html);
        Assert.AreEqual(0, CountOf(rendered.Html, "<arcgis-map"), rendered.Html);
        Assert.IsTrue(IsRoot(scene!));
        Assert.AreNotEqual(scene!.Id, scene.ViewId, "The element and view must not share the scene object's id.");
        StringAssert.Contains(rendered.Html, $"id=\"map-container-{scene.ViewId}\"");
        Assert.AreEqual(scene, scene.Map, "A top-level Scene is its own document.");
    }

    [TestMethod]
    public async Task ATopLevelSceneRendersTheSceneNavigationSlots()
    {
        await using Rendered rendered = await Render(b => Component<Scene>(b, _ => { }));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-zoom"), rendered.Html);
        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-navigation-toggle"), rendered.Html);
    }

    [TestMethod]
    public async Task ASceneInsideASceneViewRendersExactlyOneElementKeyedOnTheViewsId()
    {
        SceneView? view = null;
        Scene? scene = null;

        await using Rendered rendered = await Render(b => Component<SceneView>(b, c => view = c,
            child: c => Component<Scene>(c, s => scene = s)));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-scene"), rendered.Html);
        Assert.IsFalse(IsRoot(scene!));
        StringAssert.Contains(rendered.Html, $"id=\"map-container-{view!.Id}\"");
        Assert.AreEqual(scene, view.Map);
    }

    [TestMethod]
    public async Task AWebSceneInsideASceneViewStillRendersExactlyOneElement()
    {
        SceneView? view = null;
        WebScene? webScene = null;

        await using Rendered rendered = await Render(b => Component<SceneView>(b, c => view = c,
            child: c => Component<WebScene>(c, w => webScene = w)));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-scene"), rendered.Html);
        Assert.AreEqual(webScene, view!.Map);
    }

    [TestMethod]
    public async Task ATopLevelWebSceneRendersASceneElement()
    {
        WebScene? webScene = null;

        await using Rendered rendered = await Render(b => Component<WebScene>(b, c => webScene = c));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-scene"), rendered.Html);
        Assert.AreEqual(0, CountOf(rendered.Html, "<arcgis-map"), rendered.Html);
        Assert.AreEqual(webScene, webScene!.Map);
    }

    [TestMethod]
    public async Task ALayerInsideATopLevelSceneRegistersOnIt()
    {
        Scene? scene = null;
        GraphicsLayer? layer = null;

        await using Rendered rendered = await Render(b => Component<Scene>(b, c => scene = c,
            child: c => Component<GraphicsLayer>(c, l => layer = l)));

        Assert.AreEqual(layer, scene!.Layers!.Single());
        Assert.AreEqual(scene.ViewId, layer!.ViewId);
    }

    [TestMethod]
    public async Task ATopLevelSceneSerializesItsCameraStateAndNoRotation()
    {
        Scene? scene = null;

        await using Rendered rendered = await Render(b => Component<Scene>(b, c => scene = c, null,
            ("Tilt", 65d), ("ZIndex", 1500d)));
        using JsonDocument json = JsonDocument.Parse(JsonSerializer.Serialize(scene, scene!.GetType(), camelCase));

        Assert.AreEqual(65d, json.RootElement.GetProperty("tilt").GetDouble());
        Assert.AreEqual(1500d, json.RootElement.GetProperty("zIndex").GetDouble());
        Assert.IsFalse(json.RootElement.TryGetProperty("rotation", out _));
    }

    [TestMethod]
    public async Task RuntimeSettersOnATopLevelSceneChangeItsOwnViewProperties()
    {
        Scene? scene = null;
        await using Rendered rendered = await Render(b => Component<Scene>(b, c => scene = c));
        var extent = new Extent(xmin: -10, ymin: -10, xmax: 10, ymax: 10);

        await scene!.SetZoom(7);
        await scene.SetExtent(extent);

        Assert.AreEqual(7d, scene.Zoom);
        Assert.AreEqual(extent, scene.Extent);
    }

    [TestMethod]
    public async Task TiltAndElevationOnlyTheNestedSceneSetBecomeTheHostsValues()
    {
        SceneView? view = null;

        await using Rendered rendered = await Render(b => Component<SceneView>(b, c => view = c,
            child: c => Component<Scene>(c, _ => { }, null, ("Tilt", 60d), ("ZIndex", 900d)), ("ZIndex", 2000d)));

        Assert.AreEqual(60d, view!.Tilt);
        Assert.AreEqual(2000d, view.ZIndex);
    }

    [TestMethod]
    public async Task ALayerInsideATopLevelMapRegistersOnItAndGetsTheViewId()
    {
        Map? map = null;
        GraphicsLayer? layer = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, c => map = c,
            child: c => Component<GraphicsLayer>(c, l => layer = l)));

        Assert.AreEqual(layer, map!.Layers!.Single());
        Assert.AreEqual(map.ViewId, layer!.ViewId);
    }

    [TestMethod]
    public async Task AWidgetInsideATopLevelMapRegistersAsAWidgetOfTheRoot()
    {
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, c => map = c,
            child: c => Component<ZoomWidget>(c, _ => { })));

        Assert.IsInstanceOfType<ZoomWidget>(map!.RootWidgetList!.Single());
    }

    [TestMethod]
    public async Task AWidgetNestedInAnExpandInsideATopLevelMapRegistersOnTheRoot()
    {
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, c => map = c,
            child: c => Component<ExpandWidget>(c, _ => { },
                child: e => Component<LayerListWidget>(e, _ => { }))));

        Assert.IsTrue(map!.RootWidgetList!.Any(w => w is LayerListWidget), "The nested widget never reached the root.");
    }

    [TestMethod]
    public async Task ALayerInsideAMapInsideAMapViewStillRegistersOnTheMapViewsMap()
    {
        MapView? view = null;
        GraphicsLayer? layer = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { },
                child: m => Component<GraphicsLayer>(m, l => layer = l))));

        Assert.AreEqual(layer, view!.Map!.Layers!.Single());
    }

    [TestMethod]
    public async Task ATopLevelMapSerializesItsWidgetsAndNoSelfReference()
    {
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, c => map = c,
            child: c => Component<ZoomWidget>(c, _ => { })));
        using JsonDocument json = JsonDocument.Parse(JsonSerializer.Serialize(map, map!.GetType(), camelCase));

        Assert.AreEqual(JsonValueKind.Null, json.RootElement.GetProperty("map").ValueKind);
        Assert.AreEqual(1, json.RootElement.GetProperty("rootWidgets").GetArrayLength());
    }

    [TestMethod]
    public async Task ADeclaredZoomWidgetLeavesExactlyOneElementOnATopLevelMap()
    {
        ZoomWidget? widget = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, _ => { },
            c => Component<ZoomWidget>(c, w => widget = w)));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-zoom"), rendered.Html);
        StringAssert.Contains(rendered.Html, $"widget-component-{widget!.Id}",
            "The root must render its element with the declaring widget's id.");
    }

    [TestMethod]
    public async Task AWidgetNestedInAnExpandKeepsItsOwnElement()
    {
        await using Rendered rendered = await Render(b => Component<Map>(b, _ => { },
            c => Component<ExpandWidget>(c, _ => { },
                e => Component<ZoomWidget>(e, _ => { }))));

        Assert.AreEqual(2, CountOf(rendered.Html, "<arcgis-zoom"), rendered.Html);
    }

    [TestMethod]
    public async Task ADisabledDefaultLeavesTheDeclaredZoomWidgetRenderingItsOwnElement()
    {
        ZoomWidget? widget = null;

        await using Rendered rendered = await Render(b => Component<Map>(b, _ => { },
            c => Component<ZoomWidget>(c, w => widget = w), ("ShowZoomWidget", false)));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-zoom"), rendered.Html);
        StringAssert.Contains(rendered.Html, $"widget-component-{widget!.Id}");
    }

    [TestMethod]
    public async Task ANavigationToggleOnASceneRootRendersExactlyOneElement()
    {
        await using Rendered rendered = await Render(b => Component<SceneView>(b, _ => { },
            c => Component<NavigationToggleWidget>(c, _ => { })));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-navigation-toggle"), rendered.Html);
    }

    [TestMethod]
    public async Task ANavigationToggleOnATwoDimensionalRootStillRenders()
    {
        await using Rendered rendered = await Render(b => Component<MapView>(b, _ => { },
            c => Component<NavigationToggleWidget>(c, _ => { })));

        Assert.AreEqual(1, CountOf(rendered.Html, "<arcgis-navigation-toggle"), rendered.Html);
    }

    [TestMethod]
    public async Task AMapInsideAMapViewSendsNoRootWidgets()
    {
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, _ => { }, child: c => Component<Map>(c, m => map = m)));
        using JsonDocument json = JsonDocument.Parse(JsonSerializer.Serialize(map, map!.GetType(), camelCase));

        Assert.IsFalse(json.RootElement.TryGetProperty("rootWidgets", out _));
    }

    [TestMethod]
    public async Task AMapInsideAMapViewSendsNoAncestorRoot()
    {
        MapView? view = null;
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, m => map = m)));
        using JsonDocument viewJson =
            JsonDocument.Parse(JsonSerializer.Serialize(view, view!.GetType(), camelCase));
        using JsonDocument mapJson = JsonDocument.Parse(JsonSerializer.Serialize(map, map!.GetType(), camelCase));

        Assert.IsFalse(viewJson.RootElement.TryGetProperty("ancestorRoot", out _),
            "The view must not send the root back-reference.");
        Assert.AreEqual(JsonValueKind.Object, viewJson.RootElement.GetProperty("map").ValueKind,
            "The view still sends the map it renders.");
        Assert.IsFalse(viewJson.RootElement.GetProperty("map").TryGetProperty("ancestorRoot", out _),
            "The view's map must not send the view again as its root.");
        Assert.IsFalse(mapJson.RootElement.TryGetProperty("ancestorRoot", out _),
            "A nested map must not send the view it sits in.");
    }

    [TestMethod]
    public async Task RuntimeSettersOnATopLevelMapChangeItsOwnViewProperties()
    {
        Map? map = null;
        await using Rendered rendered = await Render(b => Component<Map>(b, c => map = c));
        var extent = new Extent(xmin: -10, ymin: -10, xmax: 10, ymax: 10);

        await map!.SetZoom(7);
        await map.SetExtent(extent);

        Assert.AreEqual(7d, map.Zoom);
        Assert.AreEqual(extent, map.Extent);
    }

    [TestMethod]
    public async Task RuntimeSettersOnANestedMapReachTheViewThatHostsIt()
    {
        MapView? view = null;
        Map? map = null;
        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c, child: c => Component<Map>(c, m => map = m)));
        var extent = new Extent(xmin: -10, ymin: -10, xmax: 10, ymax: 10);

        await map!.SetZoom(7);
        await map.SetExtent(extent);

        Assert.AreEqual(7d, view!.Zoom);
        Assert.AreEqual(extent, view.Extent);
        Assert.IsNull(map.Zoom, "The nested Map holds no view state of its own.");
    }

    [TestMethod]
    public async Task ARuntimeValueSetOnARenderedHostWinsOverALaterNestedMapValue()
    {
        var view = new MapView
        {
            CoreJsModule = new ViewSetterJsObjectReference(),
            MapRendered = true
        };
        var map = new Map { Zoom = 8 };
        MarkParameterAsBound(map, nameof(Map.Zoom));

        await view.SetZoomInView(7);
        view.MergeViewPropsFrom(map);

        Assert.AreEqual(7d, view.Zoom);
    }

    [TestMethod]
    public async Task AViewLevelValueOnTheHostWinsOverTheSameValueOnItsNestedMap()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Zoom", 8d)), ("Zoom", 5d)));

        Assert.AreEqual(5d, view!.Zoom);
    }

    [TestMethod]
    public async Task AViewLevelValueOnlyTheNestedMapSetBecomesTheHostsValue()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Zoom", 8d), ("Rotation", 30d)), ("Rotation", 10d)));

        Assert.AreEqual(8d, view!.Zoom);
        Assert.AreEqual(10d, view.Rotation);
    }

    [TestMethod]
    public async Task ACenterOnlyTheNestedMapSetBecomesTheHostsCenter()
    {
        var center = new Point(longitude: -122.4, latitude: 47.6);
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Center", center))));

        Assert.AreSame(center, view!.Center);
        Assert.AreEqual(47.6, view.Latitude);
        Assert.AreEqual(-122.4, view.Longitude);
    }

    [TestMethod]
    public async Task LatitudeAndLongitudeOnlyTheNestedMapSetBecomeTheHostsCenter()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Latitude", 47.6), ("Longitude", -122.4))));

        Assert.AreEqual(47.6, view!.Latitude);
        Assert.AreEqual(-122.4, view.Longitude);
        Assert.AreEqual(47.6, view.Center!.Latitude);
        Assert.AreEqual(-122.4, view.Center.Longitude);
    }

    [TestMethod]
    public async Task AnyHostCenterRepresentationWinsOverTheNestedMapsCenter()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null,
                ("Center", new Point(longitude: -122.4, latitude: 47.6))),
            ("Latitude", 40d)));

        Assert.AreEqual(40d, view!.Latitude);
        Assert.IsNull(view.Center);
        Assert.IsNull(view.Longitude);
    }

    [TestMethod]
    public async Task ConstraintsOnlyTheNestedMapSetBecomeTheHostsConstraints()
    {
        var constraints = new MapViewConstraints();
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Constraints", constraints))));

        Assert.AreSame(constraints, view!.Constraints);
    }

    [TestMethod]
    public async Task ConstraintsOnTheHostWinOverTheNestedMapsConstraints()
    {
        var hostConstraints = new MapViewConstraints();
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Constraints", new MapViewConstraints())),
            ("Constraints", hostConstraints)));

        Assert.AreSame(hostConstraints, view!.Constraints);
    }

    [TestMethod]
    public async Task ExplicitlyNullConstraintsOnTheHostWinOverTheNestedMapsConstraints()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Constraints", new MapViewConstraints())),
            ("Constraints", null)));

        Assert.IsNull(view!.Constraints);
    }

    [TestMethod]
    public void ExplicitlyNullConstraintsOnTheSceneHostWinOverTheNestedScenesConstraints()
    {
        var view = new SceneView();
        var scene = new Scene { Constraints = new Constraints() };
        MarkParameterAsBound(view, nameof(SceneView.Constraints));
        MarkParameterAsBound(scene, nameof(Scene.Constraints));

        view.MergeViewPropsFrom(scene);

        Assert.IsNull(view.Constraints);
    }

    [TestMethod]
    public async Task ExplicitlyNullPopupOnTheHostWinsOverTheNestedMapsPopup()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Popup", new PopupWidget())),
            ("Popup", null)));

        Assert.IsNull(view!.Popup);
    }

    [TestMethod]
    public async Task ExplicitlyNullPopupOnTheSceneHostWinsOverTheNestedMapsPopup()
    {
        SceneView? view = null;

        await using Rendered rendered = await Render(b => Component<SceneView>(b, c => view = c,
            child: c => Component<Map>(c, _ => { }, null, ("Popup", new PopupWidget())),
            ("Popup", null)));

        Assert.IsNull(view!.Popup);
    }

    [TestMethod]
    public async Task ALegacyElementMemberOnAMapViewReachesItsNestedMap()
    {
        var basemap = new Basemap();
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, _ => { },
            child: c => Component<Map>(c, m => map = m), ("Basemap", basemap)));

        Assert.AreSame(basemap, map!.Basemap);
    }

    [TestMethod]
    public async Task ExplicitlyNullBasemapOnAMapViewOverridesItsNestedMap()
    {
        Map? map = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, _ => { },
            child: c => Component<Map>(c, m => map = m, null, ("Basemap", new Basemap())),
            ("Basemap", null)));

        Assert.IsNull(map!.Basemap);
    }

    [TestMethod]
    public async Task ExplicitlyNullGroundOnASceneViewOverridesItsNestedScene()
    {
        SceneView? view = null;
        var scene = new Scene { Ground = new Ground() };

        await using Rendered rendered = await Render(b => Component<SceneView>(b, c => view = c, null,
            ("Ground", null)));
        await view!.RegisterChildComponent(scene);

        Assert.IsNull(scene.Ground);
    }

    [TestMethod]
    public async Task ALegacyElementMemberOnAMapViewWithNoChildBuildsAnImplicitMap()
    {
        var basemap = new Basemap();
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c, null, ("Basemap", basemap)));
        AdoptImplicitDocument(view!);

        Assert.IsNotNull(view!.Map);
        Assert.AreSame(basemap, view.Map!.Basemap);
        Assert.AreSame(view, view.Map.View);
    }

    [TestMethod]
    public async Task ALegacyElementMemberOnASceneViewWithNoChildBuildsAnImplicitScene()
    {
        var ground = new Ground();
        SceneView? view = null;

        await using Rendered rendered = await Render(b => Component<SceneView>(b, c => view = c, null, ("Ground", ground)));
        AdoptImplicitDocument(view!);

        Assert.IsInstanceOfType<Scene>(view!.Map);
        Assert.AreSame(ground, ((Scene)view.Map!).Ground);
    }

    [TestMethod]
    public async Task AViewWithNoChildAndNoLegacyMembersBuildsNoImplicitMap()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c));
        AdoptImplicitDocument(view!);

        Assert.IsNull(view!.Map);
    }

    [TestMethod]
    public async Task AnExplicitlyNullLegacyMemberAloneBuildsNoImplicitMap()
    {
        MapView? view = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c, null,
            ("Basemap", null)));
        AdoptImplicitDocument(view!);

        Assert.IsNull(view!.Map);
    }

    [TestMethod]
    public async Task RegisteringADeclaredMapDisposesTheImplicitMapItReplaces()
    {
        MapView? view = null;
        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c, null,
            ("Basemap", new Basemap())));
        AdoptImplicitDocument(view!);
        Map implicitMap = view!.Map!;
        var declaredMap = new Map();

        await view.RegisterChildComponent(declaredMap);

        Assert.IsTrue(implicitMap.IsDisposed);
        Assert.AreSame(declaredMap, view.Map);
        Assert.IsFalse(declaredMap.IsDisposed);
    }

    [TestMethod]
    public async Task DisposingTheHostDisposesItsImplicitMap()
    {
        MapView? view = null;
        Rendered rendered = await Render(b => Component<MapView>(b, c => view = c, null,
            ("Basemap", new Basemap())));
        AdoptImplicitDocument(view!);
        Map implicitMap = view!.Map!;

        await rendered.DisposeAsync();

        Assert.IsTrue(implicitMap.IsDisposed);
    }

    [TestMethod]
    public async Task ADeclaredGraphicReachesTheGraphicsLegend()
    {
        await using Rendered rendered = await Render(b => Component<MapView>(b, _ => { },
            child: c =>
            {
                Component<Map>(c, _ => { });
                Component<Graphic>(c, _ => { }, null,
                    (nameof(Graphic.Geometry), new Point(longitude: -74.006, latitude: 40.7128)),
                    (nameof(Graphic.Symbol), new SimpleMarkerSymbol()),
                    (nameof(Graphic.LegendLabel), "East Coast"));
                Component<GraphicsLegendWidget>(c, _ => { }, null,
                    (nameof(GraphicsLegendWidget.GraphicLabelTemplate), "{Name}"));
            }));

        StringAssert.Contains(await rendered.ReadHtmlAsync(), "East Coast",
            "The legend must list a graphic declared as child content of the view.");
    }

    [TestMethod]
    public async Task AGraphicAddedWithALegendLabelReachesTheGraphicsLegend()
    {
        MapView? view = null;
        GraphicsLegendWidget? legend = null;

        await using Rendered rendered = await Render(b => Component<MapView>(b, c => view = c,
            child: c =>
            {
                Component<Map>(c, _ => { });
                Component<GraphicsLegendWidget>(c, w => legend = w, null,
                    (nameof(GraphicsLegendWidget.GraphicLabelTemplate), "{Name}"));
            }));

        Assert.IsNotNull(legend, "The legend never rendered, so this test proves nothing.");
        Assert.IsFalse((await rendered.ReadHtmlAsync()).Contains("East Coast", StringComparison.Ordinal),
            "The legend lists a graphic that has not been added yet.");

        await view!.AddGraphic(new Graphic(new Point(longitude: -74.006, latitude: 40.7128),
            new SimpleMarkerSymbol(),
            legendLabel: "East Coast"));

        StringAssert.Contains(await WaitForMarkup(rendered, "East Coast"), "East Coast",
            "AddGraphic must reach the legend, which reads neither the view's Graphics parameter nor its own " +
            "parameters when a graphic arrives from code.");
    }

    private static async Task<string> WaitForMarkup(Rendered rendered, string expected)
    {
        var stopwatch = System.Diagnostics.Stopwatch.StartNew();
        string html = await rendered.ReadHtmlAsync();

        while (!html.Contains(expected, StringComparison.Ordinal) && stopwatch.Elapsed < TimeSpan.FromSeconds(10))
        {
            await Task.Delay(50);
            html = await rendered.ReadHtmlAsync();
        }

        return html;
    }

    /// <summary>
    ///     <c>CopyLegacyDocumentValues</c> reflects over every obsolete parameter of the view, and V5 emits a member it
    ///     removed as an <c>[Obsolete(..., error: true)]</c> parameter. Reading such a member through reflection must
    ///     not throw: the error is the compiler's, and this method reads the property whether or not it holds a value.
    ///     The probe below is a removed member shaped the way the generator emitted one before it was
    ///     repaired, which failed this path and 29 other tests before their own assertions ran.
    /// </summary>
    [TestMethod]
    public async Task CopyingLegacyDocumentValuesSkipsARemovedParameterInsteadOfReadingIt()
    {
        RemovedParameterProbeView? view = null;

        await using Rendered rendered = await Render(b => Component<RemovedParameterProbeView>(b, c => view = c, null,
            ("Basemap", new Basemap())));

        // The name is a literal: nameof on an obsolete-error member is itself the error.
        PropertyInfo removed = typeof(RemovedParameterProbeView).GetProperty("RemovedParameterProbe")!;

        // The probe is hostile on purpose. A framework path that reads every obsolete parameter has to skip a removed
        // one rather than read it, because nothing promises a removed member's body to be readable. PropertyInfo wraps
        // whatever the getter throws, which is how the failure surfaced before this guard existed.
        Assert.ThrowsExactly<TargetInvocationException>(() =>
        {
            _ = removed.GetValue(view);
        });

        AdoptImplicitDocument(view!);

        Assert.IsNotNull(view!.Map, "The implicit map is adopted when only an obsolete member is set.");
    }

    private static void AdoptImplicitDocument(MapRenderRoot root)
    {
        typeof(MapRenderRoot).GetMethod("TryAdoptImplicitDocument", BindingFlags.NonPublic | BindingFlags.Instance)!
            .Invoke(root, null);
    }

    private static void MarkParameterAsBound(MapRenderRoot root, string parameterName)
    {
        var parameters = (HashSet<string>)typeof(MapRenderRoot)
            .GetField("_boundParameters", BindingFlags.NonPublic | BindingFlags.Instance)!
            .GetValue(root)!;
        parameters.Add(parameterName);
    }

    private static bool IsRoot(MapRenderRoot root)
    {
        return (bool)typeof(MapRenderRoot)
            .GetProperty("RendersMap", BindingFlags.NonPublic | BindingFlags.Instance)!
            .GetValue(root)!;
    }

    private static int CountOf(string html, string value)
    {
        return html.Split(value).Length - 1;
    }

    // Opens a component, captures its instance, and renders the optional child content inside it.
    private static void Component<T>(RenderTreeBuilder builder, Action<T> capture,
        Action<RenderTreeBuilder>? child = null, params (string Name, object? Value)[] parameters)
        where T : IComponent
    {
        builder.OpenComponent<T>(0);

        for (int i = 0; i < parameters.Length; i++)
        {
            builder.AddAttribute(3 + i, parameters[i].Name, parameters[i].Value);
        }

        if (child is not null)
        {
            builder.AddAttribute(1, "ChildContent", (RenderFragment)child.Invoke);
        }

        builder.AddComponentReferenceCapture(2, c => capture((T)c));
        builder.CloseComponent();
    }

    // The renderer disposes every component it created, which unregisters them, so it has to outlive the assertions.
    private static async Task<Rendered> Render(RenderFragment fragment)
    {
        ServiceCollection services = new();
        IConfiguration configuration = new ConfigurationBuilder().Build();
        var jsRuntime = new StubJsRuntime();
        var jsModuleManager = new JsModuleManager();
        services.AddSingleton(configuration);
        services.AddSingleton<IJSRuntime>(jsRuntime);
        services.AddSingleton(jsModuleManager);
        services.AddSingleton(new AuthenticationManager(jsRuntime, jsModuleManager, configuration));
        services.AddSingleton<IAppValidator, StubValidator>();
        ServiceProvider provider = services.BuildServiceProvider();
        var renderer = new HtmlRenderer(provider, NullLoggerFactory.Instance);

        (HtmlRootComponent Root, string Html) rendered = await renderer.Dispatcher.InvokeAsync(async () =>
        {
            HtmlRootComponent root = await renderer.RenderComponentAsync<FragmentHost>(
                ParameterView.FromDictionary(new Dictionary<string, object?>
                {
                    [nameof(FragmentHost.Fragment)] = fragment
                }));

            return (root, root.ToHtmlString());
        });

        return new Rendered(rendered.Root, rendered.Html, renderer, provider);
    }

    private sealed class Rendered(HtmlRootComponent root, string html, HtmlRenderer renderer, ServiceProvider provider)
        : IAsyncDisposable
    {
        public string Html { get; } = html;

        // The markup as it stands now, read on the renderer's dispatcher, because ToHtmlString asserts it.
        public Task<string> ReadHtmlAsync()
        {
            return renderer.Dispatcher.InvokeAsync(() =>
            {
                return root.ToHtmlString();
            });
        }

        public async ValueTask DisposeAsync()
        {
            await renderer.DisposeAsync();
            await provider.DisposeAsync();
        }
    }

    private class FragmentHost : ComponentBase
    {
        [Parameter]
        public RenderFragment? Fragment { get; set; }

        protected override void BuildRenderTree(RenderTreeBuilder builder)
        {
            builder.AddContent(0, Fragment);
        }
    }

    // A view carrying a removed V4 member, shaped the way the generator emitted one before it was repaired:
    // an error-severity obsolete parameter whose body throws. Reading it is what CopyLegacyDocumentValues must not do.
    private sealed class RemovedParameterProbeView : MapView
    {
        // BL0007: the parameter carries no value, which is why it has a body rather than an auto-property.
#pragma warning disable BL0007
        /// <summary>
        ///     A parameter V5 removed; nothing reads or writes it except the reflection under test.
        /// </summary>
        [Obsolete("RemovedParameterProbe was removed in V5.", true)]
        [Parameter]
        public EventCallback<BlurEvent> RemovedParameterProbe
        {
            get => throw new NotSupportedException("RemovedParameterProbe was removed in V5.");
            set => throw new NotSupportedException("RemovedParameterProbe was removed in V5.");
        }
#pragma warning restore BL0007
    }

    private class StubValidator : IAppValidator
    {
        public ValueTask ValidateLicense()
        {
            return ValueTask.CompletedTask;
        }
    }

    private class StubJsRuntime : IJSRuntime
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            return ValueTask.FromResult(default(TValue)!);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            return ValueTask.FromResult(default(TValue)!);
        }
    }

    private sealed class ViewSetterJsObjectReference : IJSObjectReference
    {
        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            return InvokeAsync<TValue>(identifier, CancellationToken.None, args);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            object result = new ViewExtentUpdate(new Extent(), null, null, null);

            return ValueTask.FromResult((TValue)result);
        }
    }
}
