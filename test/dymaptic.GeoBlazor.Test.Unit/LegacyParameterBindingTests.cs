using Bunit;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Settings;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using NSubstitute;
using System.Reflection;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A parameter name a component does not declare is not a compile error in Blazor: the renderer puts it in the
///     component's unmatched-attribute dictionary, and GeoBlazor splats that dictionary onto the <c>arcgis-*</c>
///     element. A V4 name that V5 renamed therefore compiled without a
///     warning and then either did nothing (<c>style="Ruler"</c>) or threw
///     <c>ReferenceError: OnMapPointerMove is not defined</c> as an inline DOM handler.
/// </summary>
/// <remarks>
///     These tests drive the same path the markup does, <c>RenderTreeBuilder.AddAttribute(name, value)</c>, with the
///     V4 name, and then check both halves of the repair: the old name reached the V5 member, and it did not reach
///     the element. <see cref="AnUnknownParameterStillLandsOnTheElement" /> is the positive control, because the
///     element assertion proves nothing if the harness cannot reproduce the silent path.
/// </remarks>
[TestClass]
public sealed class LegacyParameterBindingTests : BunitContext
{
    [TestMethod]
    [DataRow(typeof(MapView), "arcgis-map", "OnDoubleClick", "OnViewDoubleClick")]
    [DataRow(typeof(MapView), "arcgis-map", "OnHold", "OnViewHold")]
    [DataRow(typeof(MapView), "arcgis-map", "OnImmediateClick", "OnViewImmediateClick")]
    [DataRow(typeof(MapView), "arcgis-map", "OnImmediateDoubleClick", "OnViewImmediateDoubleClick")]
    [DataRow(typeof(MapView), "arcgis-map", "OnMouseWheel", "OnViewMouseWheel")]
    [DataRow(typeof(MapView), "arcgis-map", "OnPointerDown", "OnViewPointerDown")]
    [DataRow(typeof(MapView), "arcgis-map", "OnPointerEnter", "OnViewPointerEnter")]
    [DataRow(typeof(MapView), "arcgis-map", "OnPointerLeave", "OnViewPointerLeave")]
    [DataRow(typeof(MapView), "arcgis-map", "OnPointerMove", "OnViewPointerMove")]
    [DataRow(typeof(MapView), "arcgis-map", "OnPointerUp", "OnViewPointerUp")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnDoubleClick", "OnViewDoubleClick")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnHold", "OnViewHold")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnImmediateClick", "OnViewImmediateClick")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnImmediateDoubleClick", "OnViewImmediateDoubleClick")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnMouseWheel", "OnViewMouseWheel")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnPointerDown", "OnViewPointerDown")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnPointerEnter", "OnViewPointerEnter")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnPointerLeave", "OnViewPointerLeave")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnPointerMove", "OnViewPointerMove")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnPointerUp", "OnViewPointerUp")]
    public void RenamedViewEventBindsItsV5CallbackFromTheV4Name(Type viewType, string tagName, string oldName,
        string newName)
    {
        Configure();
        PropertyInfo newMember = viewType.GetProperty(newName)
            ?? throw new AssertFailedException($"{viewType.Name}.{newName} does not exist.");
        PropertyInfo oldMember = viewType.GetProperty(oldName)
            ?? throw new AssertFailedException(
                $"{viewType.Name}.{oldName} is not a member, so Blazor captures it as an unmatched attribute.");

        Assert.AreEqual(newMember.PropertyType, oldMember.PropertyType,
            $"{viewType.Name}.{oldName} must forward to {newName}, so it has to hold the same callback type.");
        object callback = NonEmptyCallback(newMember.PropertyType);

        (IRenderedComponent<IComponent> cut, IComponent instance) = RenderComponent(viewType, oldName, callback);

        Assert.IsTrue(HasDelegate(newMember.GetValue(instance)),
            $"{viewType.Name}.{oldName} did not reach {newName}.");
        Assert.IsNull(cut.Find(tagName).GetAttribute(oldName),
            $"{viewType.Name}.{oldName} was splatted onto <{tagName}> as a DOM attribute, which is the silent "
            + "path the issue reports.");
    }

    [TestMethod]
    [DataRow(typeof(MapView), "arcgis-map", "OnBlur")]
    [DataRow(typeof(MapView), "arcgis-map", "OnFocus")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnBlur")]
    [DataRow(typeof(SceneView), "arcgis-scene", "OnFocus")]
    public void RemovedViewEventIsAnObsoleteErrorNotADomHandler(Type viewType, string tagName, string name)
    {
        Configure();
        PropertyInfo removed = viewType.GetProperty(name)
            ?? throw new AssertFailedException($"{viewType.Name}.{name} is not a member.");
        ObsoleteAttribute obsolete = removed.GetCustomAttribute<ObsoleteAttribute>()
            ?? throw new AssertFailedException($"{viewType.Name}.{name} is not [Obsolete].");

        // <arcgis-map> and <arcgis-scene> raise neither event in ArcGIS 5.1, so there is no V5 member to forward
        // to. A warning would still compile and still do nothing, so this one has to stop the build.
        Assert.IsTrue(obsolete.IsError, $"{viewType.Name}.{name} has no V5 target, so it must be a build error.");

        object callback = NonEmptyCallback(removed.PropertyType);
        (IRenderedComponent<IComponent> cut, IComponent instance) = RenderComponent(viewType, name, callback);

        Assert.IsNull(cut.Find(tagName).GetAttribute(name),
            $"{viewType.Name}.{name} was splatted onto <{tagName}> instead of failing the build.");
        Assert.IsFalse(HasDelegate(removed.GetValue(instance)),
            $"{viewType.Name}.{name} must ignore the value: a component reads its own parameters when it applies "
            + "a change set, so a throwing or storing accessor would either break rendering or imply the event "
            + "still fires.");
    }

    /// <summary>
    ///     V4 <c>ScaleBarWidget.Style</c> held <c>ScaleBarWidgetStyle</c>; V5's <c>BarStyle</c> holds
    ///     <c>ScaleBarStyle</c>. The forwarder casts between them so the old value keeps working, and the old
    ///     name no longer lands on the element as an HTML <c>style</c> attribute.
    /// </summary>
    [TestMethod]
    public void ScaleBarStyleBindsBarStyleAndIsNeverRenderedAsAStyleAttribute()
    {
        Configure();
        (IRenderedComponent<IComponent> cut, IComponent instance) = RenderComponent(typeof(ScaleBarWidget), "Style",
            (ScaleBarWidgetStyle?)ScaleBarWidgetStyle.Ruler);

        Assert.AreEqual((ScaleBarStyle?)ScaleBarStyle.Ruler, ((ScaleBarWidget)instance).BarStyle,
            "ScaleBarWidget.Style did not reach BarStyle.");
        Assert.IsNull(cut.Find("arcgis-scale-bar").GetAttribute("style"),
            "ScaleBarWidget.Style was splatted onto <arcgis-scale-bar> as an HTML style attribute.");
    }

    /// <summary>
    ///     V4 <c>SliderWidget.OnThumbDrag</c> became <c>OnInput</c>, which fires while a thumb is dragged. The
    ///     old name forwards so existing markup keeps compiling and the handler is actually wired.
    /// </summary>
    [TestMethod]
    public void SliderThumbDragBindsOnInputAndIsNeverRenderedAsACallbackAttribute()
    {
        Configure();
        (IRenderedComponent<IComponent> cut, IComponent instance) = RenderComponent(typeof(SliderWidget), "OnThumbDrag",
            EventCallback.Factory.Create(this, () => { }));

        Assert.IsTrue(((SliderWidget)instance).OnInput.HasDelegate,
            "SliderWidget.OnThumbDrag did not reach OnInput.");
        Assert.IsNull(cut.Find("arcgis-slider").GetAttribute("onthumbdrag"),
            "SliderWidget.OnThumbDrag was splatted onto <arcgis-slider> as a DOM handler.");
    }

    /// <summary>
    ///     V4 <c>SliderWidget.StepInterval</c> has no V5 spelling: <c>Steps</c> holds the positions a thumb may
    ///     snap to, not a single interval. With nothing to forward to, the old name has to stop the build.
    /// </summary>
    [TestMethod]
    public void RemovedStepIntervalIsAnObsoleteErrorNotADomAttribute()
    {
        PropertyInfo removed = typeof(SliderWidget).GetProperty("StepInterval")
            ?? throw new AssertFailedException("SliderWidget.StepInterval is not a member.");
        ObsoleteAttribute obsolete = removed.GetCustomAttribute<ObsoleteAttribute>()
            ?? throw new AssertFailedException("SliderWidget.StepInterval is not [Obsolete].");

        Assert.IsTrue(obsolete.IsError, "StepInterval has no V5 target, so it must be a build error.");

        var slider = new SliderWidget();
        removed.SetValue(slider, 10_000d);
        Assert.IsNull(removed.GetValue(slider),
            "StepInterval must stay inert. It cannot forward, and a component reads its own parameters when it "
            + "applies a change set, so a throwing accessor would break rendering.");
    }

    /// <summary>
    ///     The positive control for every element assertion above: a name the component does not declare really
    ///     does reach the element. If this stopped holding, those assertions would prove nothing. A widget and a
    ///     view are both covered, because they splat through different members (<c>Widget.AdditionalAttributes</c>
    ///     and <c>MapRenderRoot.UnMatchedAttributes</c>).
    /// </summary>
    [TestMethod]
    [DataRow(typeof(ScaleBarWidget), "arcgis-scale-bar")]
    [DataRow(typeof(MapView), "arcgis-map")]
    public void AnUnknownParameterStillLandsOnTheElement(Type componentType, string tagName)
    {
        Configure();
        (IRenderedComponent<IComponent> cut, IComponent _) = RenderComponent(componentType, "StyleTypo", "Ruler");

        Assert.AreEqual("Ruler", cut.Find(tagName).GetAttribute("StyleTypo"),
            "An undeclared parameter name must reach the element, which is the path the forwarders remove.");
    }

    private void Configure()
    {
        JSInterop.Mode = JSRuntimeMode.Loose;
        var configuration = new ConfigurationBuilder().Build();
        var jsModuleManager = new JsModuleManager();
        Services.AddSingleton<IConfiguration>(configuration);
        Services.AddSingleton(Substitute.For<IAppValidator>());
        Services.AddSingleton(jsModuleManager);
        Services.AddSingleton(new AuthenticationManager(JSInterop.JSRuntime, jsModuleManager, configuration));
    }

    private (IRenderedComponent<IComponent> Cut, IComponent Instance) RenderComponent(Type componentType, string parameterName,
        object? value)
    {
        IComponent? instance = null;
        IRenderedComponent<IComponent> cut = Render(builder =>
        {
            builder.OpenComponent(0, componentType);
            builder.AddAttribute(1, parameterName, value);

            if (typeof(Widget).IsAssignableFrom(componentType))
            {
                builder.AddAttribute(2, nameof(Widget.View), new MapView());
            }

            builder.AddComponentReferenceCapture(3, component => instance = (IComponent)component);
            builder.CloseComponent();
        });

        return (cut, instance!);
    }

    /// <summary>
    ///     A callback that reports <c>HasDelegate</c>, built at runtime because the payload type differs per
    ///     event. The delegate is never invoked, so it does not need the payload signature.
    /// </summary>
    private static object NonEmptyCallback(Type callbackType)
    {
        object callback = Activator.CreateInstance(callbackType, [null, (Action)(() => { })])!;
        Assert.IsTrue(HasDelegate(callback), $"{callbackType.Name} was built without a delegate.");

        return callback;
    }

    private static bool HasDelegate(object? callback)
    {
        Assert.IsNotNull(callback);

        return (bool)callback.GetType().GetProperty("HasDelegate")!.GetValue(callback)!;
    }
}
