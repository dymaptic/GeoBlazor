using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Exceptions;
using System.Reflection;

// the tests assign component parameters directly, as an application never would after render
#pragma warning disable BL0005

namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class MapRenderRootTests
{
    private const BindingFlags Declared = BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly;
    private const BindingFlags NonPublic = BindingFlags.NonPublic | BindingFlags.Instance;

    private static readonly string[] viewLevelProperties =
    [
        nameof(MapRenderRoot.Center), nameof(MapRenderRoot.Latitude), nameof(MapRenderRoot.Longitude),
        nameof(MapRenderRoot.Zoom), nameof(MapRenderRoot.Scale), nameof(MapRenderRoot.Rotation),
        nameof(MapRenderRoot.Extent), nameof(MapRenderRoot.PopupEnabled), nameof(MapRenderRoot.SpatialReference),
        nameof(MapRenderRoot.Highlights), nameof(MapRenderRoot.TimeExtent), nameof(MapRenderRoot.BackgroundColor)
    ];

    private static readonly Type[] otherRootTypes =
        [typeof(Map), typeof(Scene), typeof(WebMap), typeof(WebScene), typeof(View), typeof(MapView),
            typeof(SceneView)];

    // Every public member the engine carried on View before it moved to MapRenderRoot.
    private static readonly string[] movedViewMembers =
    [
        "AddGraphic", "AddGraphics", "AddLayer", "AddWidget", "AllowDefaultEsriLogin", "AuthenticationManager",
        "BackgroundColor", "Class", "ClearGraphics", "Configuration", "EventRateLimitInMilliseconds",
        "ExcludeApiKey", "ExtentChangedInJs", "GetCursor", "GetDotNetActionObjectReference",
        "GetDotNetPopupTemplateObjectReference", "GetId", "GetPopupWidget", "GetRateLimitInMilliseconds",
        "GetSpatialReference", "GraphicSerializationChunkSize", "Latitude", "Load", "LoadOnRender", "Longitude",
        "Map", "MapRenderTimeoutInMilliseconds", "OnExceptionHandler", "OnExtentChanged", "OnJavascriptError",
        "OnJavascriptErrorHandler", "OnJavascriptExtentChanged", "OnJsSpatialReferenceChanged",
        "OnJsViewInitialized", "OnJsViewLayerViewCreate", "OnJsViewRendered", "OnSpatialReferenceChanged",
        "OnViewInitialized", "OnViewRendered", "PromptForArcGISKey", "PromptForOAuthLogin",
        "QueryResultsMaxSizeLimit", "Refresh", "RegisterChildComponent", "RegisterGraphicFromJs", "RemoveGraphic",
        "RemoveGraphics", "RemoveLayer", "RemoveWidget", "SetBackgroundColor", "SetCenter", "SetCursor",
        "SetSpatialReference", "ShowZoomWidget", "Style", "UnMatchedAttributes", "UnregisterChildComponent",
        "ValidateRequiredChildren", "WhenLayerView", "WhiteLabel", "Widgets"
    ];

    [TestMethod]
    public void EachViewLevelPropertyIsDeclaredOnceOnMapRenderRoot()
    {
        foreach (string property in viewLevelProperties)
        {
            Assert.IsNotNull(typeof(MapRenderRoot).GetProperty(property, Declared),
                $"{property} must be declared on MapRenderRoot.");

            foreach (Type type in otherRootTypes)
            {
                Assert.IsNull(type.GetProperty(property, Declared),
                    $"{type.Name} redeclares {property}; it must inherit it from MapRenderRoot.");
            }
        }
    }

    [TestMethod]
    public void ViewKeepsEveryMemberItCarriedBeforeTheEngineMoved()
    {
        foreach (string member in movedViewMembers)
        {
            Assert.IsNotEmpty(typeof(View).GetMember(member, BindingFlags.Public | BindingFlags.Instance),
                $"View lost the public member {member}.");
        }
    }

    [TestMethod]
    public void ViewsAreRenderRootsAndANestedMapIsNot()
    {
        Assert.IsTrue(IsRenderRoot(new MapView()));
        Assert.IsTrue(IsRenderRoot(new SceneView()));
        Assert.IsFalse(IsRenderRoot(new Map()));
        Assert.IsFalse(IsRenderRoot(new WebMap()));
    }

    [TestMethod]
    public void ViewIdIsTheOwnIdOnTheViewTree()
    {
        var mapView = new MapView();
        var sceneView = new SceneView();

        Assert.AreEqual(mapView.Id, mapView.ViewId);
        Assert.AreEqual(sceneView.Id, sceneView.ViewId);
    }

    [TestMethod]
    public void ANestedMapReportsTheIdOfItsView()
    {
        var view = new MapView();
        var map = new Map { View = view };

        Assert.AreEqual(view.Id, map.ViewId);
        Assert.AreEqual(view.Id, ((MapComponent)map).ViewId);
    }

    [TestMethod]
    public async Task ANestedMapRefusesTheEngineMethodsOfARenderRoot()
    {
        var map = new Map();

        await Assert.ThrowsAsync<InvalidOperationException>(() => map.AddLayer(new GraphicsLayer()));
        await Assert.ThrowsAsync<InvalidOperationException>(() => map.AddGraphic(new Graphic()));
        await Assert.ThrowsAsync<InvalidOperationException>(() => map.ClearGraphics());
        await Assert.ThrowsAsync<InvalidOperationException>(() => map.AddWidget(new ZoomWidget()));
        Assert.Throws<InvalidOperationException>(map.Load);
    }

    [TestMethod]
    public async Task ANestedMapStillSendsItsLayersToItsView()
    {
        var view = new MapView();
        var map = new Map { View = view };
        var layer = new GraphicsLayer();
        await view.RegisterChildComponent(map);

        await map.RegisterChildComponent(layer);

        Assert.AreEqual(layer, map.Layers!.Single());
    }

    [TestMethod]
    public async Task ANestedMapRefreshFallsThroughToMapComponent()
    {
        // an unrendered component has no render handle, so the engine's Refresh would throw here
        await new Map().Refresh();
    }

    [TestMethod]
    public void ARenderRootWithoutAMapFailsValidation()
    {
        Assert.Throws<MissingRequiredChildElementException>(() => new MapView().ValidateRequiredChildren());
    }

    [TestMethod]
    public void ANestedMapNeedsNoMapOfItsOwn()
    {
        new Map().ValidateRequiredChildren();
    }

    [TestMethod]
    public async Task TwoDViewSendsRotationToJavaScript()
    {
        var view = new MapView();
        await view.SetRotation(30);
        Dictionary<string, object?> arguments = [];

        InvokeProtected(view, "ApplyExtraBuildArgs", arguments);

        Assert.AreEqual(30d, arguments["rotation"]);
        Assert.HasCount(1, arguments);
    }

    [TestMethod]
    public async Task ThreeDViewSendsTiltAndElevationToJavaScript()
    {
        var view = new SceneView();
        await view.SetProperty(nameof(SceneView.Tilt), 45d);
        await view.SetProperty(nameof(SceneView.ZIndex), 1200d);
        Dictionary<string, object?> arguments = [];

        InvokeProtected(view, "ApplyExtraBuildArgs", arguments);

        Assert.AreEqual(45d, arguments["tilt"]);
        Assert.AreEqual(1200d, arguments["zIndex"]);
        Assert.HasCount(2, arguments);
    }

    [TestMethod]
    public void SceneRootSendsTiltAndElevationInsteadOfRotation()
    {
        var scene = new Scene { Tilt = 45, ZIndex = 1200, Rotation = 30 };
        Dictionary<string, object?> arguments = [];

        InvokeProtected(scene, "ApplyExtraBuildArgs", arguments);

        Assert.AreEqual(45d, arguments["tilt"]);
        Assert.AreEqual(1200d, arguments["zIndex"]);
        Assert.HasCount(2, arguments);
    }

    [TestMethod]
    public async Task SceneRootExtentChangeFromJavaScriptUpdatesTiltAndElevation()
    {
        var scene = new Scene();

        await scene.OnJavascriptExtentChanged(new Extent(2, 1, 4, 3),
            new Point(longitude: -117, latitude: 34, z: 900), 8, 5000, tilt: 45);

        Assert.AreEqual(45d, scene.Tilt);
        Assert.AreEqual(900d, scene.ZIndex);
        Assert.AreEqual(8d, scene.Zoom);
    }

    [TestMethod]
    public void WebSceneIsASceneAndAMap()
    {
        Assert.IsTrue(typeof(Scene).IsAssignableFrom(typeof(WebScene)));
        Assert.IsTrue(typeof(Map).IsAssignableFrom(typeof(WebScene)));
        Assert.IsTrue(typeof(Map).IsAssignableFrom(typeof(Scene)));
    }

    [TestMethod]
    public async Task TwoDExtentChangeFromJavaScriptUpdatesRotationZoomAndScale()
    {
        var view = new MapView();
        var extent = new Extent(2, 1, 4, 3);

        await view.OnJavascriptExtentChanged(extent, new Point(longitude: -117, latitude: 34), 8, 5000,
            rotation: 30);

        Assert.AreEqual(extent, view.Extent);
        Assert.AreEqual(-117d, view.Center!.Longitude);
        Assert.AreEqual(30d, view.Rotation);
        Assert.AreEqual(8d, view.Zoom);
        Assert.AreEqual(5000d, view.Scale);
        Assert.IsFalse(view.ExtentChangedInJs);
    }

    [TestMethod]
    public async Task ThreeDExtentChangeFromJavaScriptUpdatesTiltAndElevation()
    {
        var view = new SceneView();
        var extent = new Extent(2, 1, 4, 3);

        await view.OnJavascriptExtentChanged(extent, new Point(longitude: -117, latitude: 34, z: 900), 8, 5000,
            tilt: 45);

        Assert.AreEqual(45d, view.Tilt);
        Assert.AreEqual(900d, view.ZIndex);
        Assert.AreEqual(8d, view.Zoom);
    }

    [TestMethod]
    public async Task ExtentChangedInJavaScriptIsFlaggedWhenItDiffersFromMarkup()
    {
        var view = new MapView { Extent = new Extent(2, 1, 4, 3) };

        await view.OnJavascriptExtentChanged(new Extent(20, 10, 40, 30), null, 8, 5000);

        Assert.IsTrue(view.ExtentChangedInJs);
    }

    // A sketch can draw into a graphics layer that a GroupLayer holds, and the graphics sync resolves the sketched
    // graphic's layer by id. Only the map's own layers were searched, so a draw into a nested layer never reached
    // that layer's C# Graphics.
    [TestMethod]
    public async Task GraphicsLayerInsideAGroupLayerIsFoundById()
    {
        MapView view = new();
        Map map = new() { View = view };
        GraphicsLayer graphicsLayer = new();
        GroupLayer groupLayer = new();
        await view.RegisterChildComponent(map);
        await map.RegisterChildComponent(groupLayer);
        await groupLayer.RegisterChildComponent(graphicsLayer);

        Assert.AreEqual(graphicsLayer, FindGraphicsLayer(view, graphicsLayer.Id));
    }

    // A group layer that holds itself is malformed, and one hand-built in markup can: the lookup has to return
    // rather than follow the cycle until the stack runs out.
    [TestMethod]
    public async Task LayerLookupReturnsFromAGroupLayerThatHoldsItself()
    {
        MapView view = new();
        Map map = new() { View = view };
        GraphicsLayer graphicsLayer = new();
        GroupLayer groupLayer = new();
        await view.RegisterChildComponent(map);
        await map.RegisterChildComponent(groupLayer);
        await groupLayer.RegisterChildComponent(graphicsLayer);
        groupLayer.Layers = [groupLayer, graphicsLayer];

        Assert.AreEqual(graphicsLayer, FindGraphicsLayer(view, graphicsLayer.Id));
        Assert.IsNull(FindGraphicsLayer(view, Guid.NewGuid()));
    }

    private static GraphicsLayer? FindGraphicsLayer(MapRenderRoot view, Guid layerId)
    {
        MethodInfo method = typeof(MapRenderRoot).GetMethod("FindGraphicsLayer", NonPublic,
            [typeof(Guid?)])!;

        return (GraphicsLayer?)method.Invoke(view, [layerId]);
    }

    private static bool IsRenderRoot(MapRenderRoot root) =>
        (bool)typeof(MapRenderRoot).GetProperty("IsRenderRoot", NonPublic)!.GetValue(root)!;

    private static void InvokeProtected(MapRenderRoot root, string method, params object[] arguments) =>
        typeof(MapRenderRoot).GetMethod(method, NonPublic)!.Invoke(root, arguments);
}
