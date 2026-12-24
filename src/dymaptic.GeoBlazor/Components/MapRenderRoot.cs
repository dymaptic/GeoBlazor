// ReSharper disable RedundantCast

namespace dymaptic.GeoBlazor.Components;

public abstract partial class MapRenderRoot : MapComponent
{
    #region Injected Services

    /// <summary>
    ///     A set of key/value application configuration properties, that can be populated from `appsettings.json, environment variables, or other sources.
    /// </summary>
    [Inject]
    public IConfiguration Configuration { get; set; } = null!;

    /// <summary>
    ///     Handles OAuth authentication
    /// </summary>
    [Inject]
    public AuthenticationManager AuthenticationManager { get; set; } = null!;

    /// <summary>
    ///     Validates the GeoBlazor registration key
    /// </summary>
    [Inject]
    private IAppValidator AppValidator { get; set; } = null!;

    #endregion


    #region Parameters

    /// <summary>
    ///     Inline css styling attribute
    /// </summary>
    [Parameter]
    public string Style { get; set; } = string.Empty;

    /// <summary>
    ///     Inline html/css class selector for applying css
    /// </summary>
    [Parameter]
    public string Class { get; set; } = string.Empty;

    /// <summary>
    ///     The Latitude for the Center point of the view
    /// </summary>
    [Parameter]
    public double? Latitude { get; set; }

    /// <summary>
    ///     The Longitude for the Center point of the view
    /// </summary>
    [Parameter]
    public double? Longitude { get; set; }

    /// <summary>
    ///     The background color of the View. If the view's map changes, the view's background is reset to the map's background, even if the user set it previously.
    /// </summary>
    [Parameter]
    public MapColor? BackgroundColor { get; set; }

    /// <summary>
    ///     Allows maps to be rendered without an Api or OAuth Token, which will trigger a default esri login popup.
    /// </summary>
    [Parameter]
    public bool? AllowDefaultEsriLogin { get; set; }

    /// <summary>
    ///     Boolean flag that can be set to false to prevent the View from automatically rendering with the Blazor components.
    /// </summary>
    [Parameter]
    public bool LoadOnRender { get; set; } = true;

    /// <summary>
    ///     Provides an override for the default behavior of requiring an API key. By setting to "false", all calls to ArcGIS services will trigger a sign-in popup.
    /// </summary>
    /// <remarks>
    ///     Setting this to "false" is the same as setting <see cref="AllowDefaultEsriLogin" /> to "true". This is provided simply for convenience of discovery.
    /// </remarks>
    [Parameter]
    public bool? PromptForArcGISKey { get; set; }

    /// <summary>
    ///     If you set an <c>AppId</c> in your configuration, setting this to true will cause the app to attempt to auto-login using ArcGIS OAuth.
    /// </summary>
    [Parameter]
    public bool? PromptForOAuthLogin { get; set; }

    /// <summary>
    ///     Determines if the view should automatically show the zoom widget controls (+/-) in the top left corner of the view. Defaults to true.
    /// </summary>
    [Parameter]
    public bool ShowZoomWidget { get; set; } = true;

    /// <summary>
    ///     Determines if the view should automatically show the navigation toggle widget, which switches a scene between
    ///     pan and rotate navigation modes. Defaults to true. The navigation toggle applies to a 3D
    ///     <see cref="Views.SceneView" /> only, because the ArcGIS navigation toggle is a scene-only widget.
    /// </summary>
    [Parameter]
    public bool ShowNavigationToggleWidget { get; set; } = true;


    [Parameter]
#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member
    public string? WhiteLabel { get; set; }
#pragma warning restore CS1591 // Missing XML comment for publicly visible type or member

    /// <summary>
    ///     Captures any additional attributes that are not explicitly defined as parameters.
    /// </summary>
    [Parameter(CaptureUnmatchedValues = true)]
    public Dictionary<string, object>? UnMatchedAttributes { get; set; }

    /// <summary>
    ///     The <see cref="MapRenderRoot" /> that already renders the element this component sits in. It is set by the
    ///     fixed <c>GeoBlazorRoot</c> cascade of the rendering root, and is null for a component that is itself the
    ///     top level.
    /// </summary>
    /// <remarks>
    ///     Never serialized: it points back at the root that is already being serialized, so writing it would send
    ///     the whole view, and the view's map, a second time. No TypeScript reads it.
    /// </remarks>
    [CascadingParameter(Name = "GeoBlazorRoot")]
    [JsonIgnore]
    public MapRenderRoot? AncestorRoot { get; set; }

    #endregion


    #region View-Level Properties

    // These properties are declared once, here. Map, Scene, View, MapView, and SceneView inherit them rather than
    // redeclaring them, so a generated member can never shadow an inherited one.

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.center-property">GeoBlazor Docs</a>
    ///     Represents the view&apos;s center point; when setting the center, you may pass a
    ///     Point instance, numbers representing
    ///     a longitude/latitude pair (<c>[-100.4593, 36.9014]</c>), or a string attribute representing a longitude/latitude pair (&quot;-100.4593, 36.9014&quot;).
    ///     Setting the <c>center</c> immediately changes the current view. For animating the view, see this component&apos;s goTo() method.
    ///     The returned Point object is always
    ///     in the spatial reference of the view and may be modified internally.
    ///     To persist the returned object, create a clone using clone() method.
    ///     <b>Notes</b>
    ///     If the spatial reference of <c>center</c> set in the constructor does not match the spatialReference of the view, then the
    ///     projectOperator will be loaded dynamically.
    ///     At runtime, the projectOperator must be
    ///     loaded when
    ///     setting the <c>center</c> to a spatial reference that doesn&apos;t match the view spatial reference. You can check if the projectOperator is
    ///     loaded prior to setting the center by calling isLoaded()
    ///     method. If it is not yet loaded, you can call load() method.
    ///     <para>example</para>
    ///     <para>example</para>
    ///     <code>
    ///     // Sets the initial center point of the map component to lon/lat coordinates
    ///     // lon/lat will be projected to match the spatial reference of the view
    ///     const viewElement = document.querySelector(&quot;arcgis-map&quot;);
    ///     viewElement.center = [-98, 39]; // lon, lat
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Updates the view&apos;s center point to a pre-determined Point object
    ///     let centerPoint = new Point({
    ///     x: 12804.24,
    ///     y: -1894032.09,
    ///     spatialReference: {
    ///     wkid: viewElement.spatialReference // wkid 2027
    ///     }
    ///     });
    ///     const viewElement = document.querySelector(&quot;arcgis-map&quot;);
    ///     viewElement.center = centerPoint;
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // the point&apos;s spatialReference does not match the view&apos;s spatialReference
    ///     // the projectOperator will be used to project the point to match
    ///     // the view&apos;s spatialReference
    ///     const centerPoint = new Point({
    ///     x: -8746995,
    ///     y: 4352308,
    ///     spatialReference: {
    ///     wkid: 8857
    ///     }
    ///     });
    ///     if (!projectOperator.isLoaded()) {
    ///     await projectOperator.load();
    ///     }
    ///     const viewElement = document.querySelector(&quot;arcgis-map&quot;);
    ///     viewElement.center = centerPoint;
    ///     </code>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public Point? Center { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.extent-property">GeoBlazor Docs</a>
    ///     The extent represents the visible portion of a map within the view as an instance of <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/Extent/">Extent</a>.
    ///     Setting the extent immediately changes the view without animation. To animate
    ///     the view, see this component's <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#goTo">goTo()</a> method.
    ///     When the view is rotated, the extent does not update to include the newly visible portions of the map.
    ///     <b>Notes</b>
    ///     If the spatial reference of <c>extent</c> set does not match the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#spatialReference">spatialReference</a> of the view, then the
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/">projectOperator</a> will be loaded dynamically.
    ///     At runtime, the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/">projectOperator</a>
    ///     must be <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/#load">loaded</a> when
    ///     setting the <c>extent</c> to a spatial reference that doesn't match the view spatial reference. You can check if the projectOperator is
    ///     loaded prior to setting the extent by calling <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/#isLoaded">isLoaded()</a>
    ///     method. If it is not yet loaded, you can call the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/#load">load</a> method.
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public Extent? Extent { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.highlights-property">GeoBlazor Docs</a>
    ///     Represents a collection of <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/support/HighlightOptions/">HighlightOptions</a>
    ///     objects which can be used to highlight features throughout an application. Highlighting works by applying highlight options to one or
    ///     more features. You can configure these options (such as color or opacity) to define how a feature will be visually
    ///     emphasized.
    ///     A maximum of six <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/support/HighlightOptions/">HighlightOptions</a>
    ///     objects are supported in the collection, and they can be added, removed, and reordered freely. Their order in the collection determines priority, with the last
    ///     object having the highest priority. If you apply more than one highlight to a feature, the one that is last within
    ///     the collection will be applied. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/support/HighlightOptions/">HighlightOptions</a>
    ///     object must be part of this collection in order to be applied to features.
    ///     To highlight a feature, use the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/layers/FeatureLayerView/#highlight">highlight()</a>
    ///     method on the relevant <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/layers/LayerView/">LayerView</a> instance. To apply specific
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/support/HighlightOptions/">HighlightOptions</a>, include the
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/support/HighlightOptions/#name">name</a> in the <c>highlight()</c> method's <c>options</c> parameter.
    ///     If no <c>name</c> is provided, the feature will use the <c>default</c> highlight options.
    ///     The table below shows the default highlight options in the View's highlights collection if the collection has not
    ///     been modified:
    ///     <list type="table">
    ///     <listheader><term>Highlight options name</term><description>Description; Default settings</description></listheader>
    ///     <item><term>default</term><description>The default highlight options. Used when <c>layerView.highlight()</c> is called without specifying any particular highlight options.; <c> { name: "default", color: "cyan", haloOpacity: 1, fillOpacity: 0.25, shadowColor: "black", shadowOpacity: 0.4, shadowDifference: 0.2}</c></description></item>
    ///     <item><term>temporary</term><description>The temporary highlight options, pre-configured for common use cases such as hovering over a feature in the view.; <c>{ name: "temporary", color: "yellow", haloOpacity: 1, fillOpacity: 0.25, shadowColor: "black", shadowOpacity: 0.4, shadowDifference: 0.2 }</c></description></item>
    ///     </list>
    ///     <para>see <a target="_blank" href="https://developers.arcgis.com/javascript/latest/sample-code/highlight-features-by-geometry/">Sample: Highlight features by geometry</a>
    ///     see <a target="_blank" href="https://developers.arcgis.com/javascript/latest/sample-code/highlight-point-features/">Sample: Highlight point features</a>
    ///     since 4.32</para>
    ///     <para>example</para>
    ///     <code>
    ///     // Use the default highlights collection to apply a highlight to features when you hover over them
    ///     // A handler can be used to remove any previous highlight when applying a new one
    ///     let hoverHighlight;
    ///     viewElement.addEventListener("arcgisViewPointerMove", async (event) =&gt; {
    ///     try {
    ///     await updateHoverHighlight(event);
    ///     } catch (error) {
    ///     if (error.name !== "AbortError") {
    ///     console.error(error);
    ///     }
    ///     }
    ///     });
    ///     const updateHoverHighlight = promiseUtils.debounce(async (event) =&gt; {
    ///     // Search for the first feature in the featureLayer at the hovered location
    ///     const response = await viewElement.hitTest(event.detail, { include: featureLayer });
    ///     const result = response.results[0];
    ///     // Remove any previous highlight, if it exists
    ///     hoverHighlight?.remove();
    ///     if (result?.type === "graphic") {
    ///     // Highlight the hit feature with the temporary highlight options
    ///     hoverHighlight = layerView.highlight(result.graphic, { name: "temporary" });
    ///     }
    ///     });
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Override the default highlights collection
    ///     const viewElement = document.querySelector("arcgis-map");
    ///     viewElement.highlights = new Collection([
    ///     { name: "default", color: "orange" },
    ///     { name: "temporary", color: "magenta" },
    ///     { name: "table", color: "cyan", fillOpacity: 0.5, haloOpacity: 0}
    ///     ]);
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Add highlight options to the collection after initialization
    ///     const selectionHighlightOptions = {
    ///     name: "selection",
    ///     color: "#ff00ff", // bright fuchsia
    ///     haloOpacity: 0.8,
    ///     fillOpacity: 0.2
    ///     };
    ///     // Add the options to the highlights collection at the first position
    ///     viewElement.highlights.add(selectionGroup, 0);
    ///     </code>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public IReadOnlyList<HighlightOptions>? Highlights { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.rotation-property">GeoBlazor Docs</a>
    ///     The clockwise rotation of due north in relation to the top of the view in degrees.
    ///     The view may be rotated by directly setting
    ///     the rotation or by using the following mouse event: <c>Right-click + Drag</c>.
    ///     Map rotation may be disabled by setting the <c>rotationEnabled</c> property
    ///     in constraints to <c>false</c>. See the code snippet below for
    ///     an example of this.
    ///     default 0
    ///     <para>example</para>
    ///     <code>
    ///     !-- Due north is rotated 90 degrees, pointing to the right side of the view --
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Due north is rotated 180 degrees, pointing to the bottom of the view
    ///     viewElement.rotation = 180;
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Due north is rotated 270 degrees, pointing to the left side of the view
    ///     viewElement.rotation = 270;
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Due north is rotated 0 degrees, pointing to the top of the view (the default)
    ///     viewElement.rotation = 0; // 360 or multiple of 360 (e.g. 720) works here as well.
    ///     </code>
    ///     <para>example</para>
    ///     <code>
    ///     // Disables map rotation
    ///     viewElement.constraints = {
    ///     rotationEnabled: false
    ///     };
    ///     </code>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Rotation { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.scale-property">GeoBlazor Docs</a>
    ///     Represents the map scale at the center of the view. Setting the scale immediately changes the view. For animating
    ///     the view, see this component's <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#goTo">goTo()</a> method.
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Scale { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.spatialreference-property">GeoBlazor Docs</a>
    ///     The spatial reference of the view. This indicates the projected or geographic coordinate system used to locate geographic features in the map.
    ///     You can change the spatialReference of the view after it is initialized by either directly changing
    ///     this property, or by changing the basemap from the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-basemap-gallery/">arcgis-basemap-gallery</a>
    ///     and <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-basemap-toggle/">arcgis-basemap-toggle</a> components.
    ///     Set <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#spatialReferenceLocked">spatialReferenceLocked</a> property to <c>true</c> to prevent users from changing the view's spatial reference at runtime.
    ///     Prior to changing the spatial reference, check if the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/">projectOperator</a>
    ///     is loaded by calling <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/#isLoaded">projectOperator.isLoaded()</a> method.
    ///     If it is not yet loaded, call <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/operators/projectOperator/#load">projectOperator.load()</a> method.
    ///     If the <c>projectOperator</c> is not loaded, the view's <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#center">center</a> will default to <c>[0, 0]</c> in the new spatial reference of the view and a console error will be thrown.
    ///     <b>Notes</b>
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/layers/LayerView/">LayerViews</a> not compatible with the view's spatial reference
    ///     are not displayed. In such case, the layer view's <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/layers/LayerView/#suspended">suspended</a>
    ///     property is <c>true</c> and <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/layers/LayerView/#spatialReferenceSupported">spatialReferenceSupported</a>
    ///     property is <c>false</c>.
    ///     When setting view's spatial reference, the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#center">center</a>, <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#extent">extent</a> or <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#viewpoint">viewpoint</a> properties are projected to the new spatial
    ///     reference. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#scale">scale</a> and <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#rotation">rotation</a> properties are adjusted to keep the content of the map at the same size and orientation on screen.
    ///     To ensure <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/TileLayer/">TileLayers</a> and
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/VectorTileLayer/">VectorTileLayers</a>
    ///     are displayed in a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#basemap">basemap</a> correctly, the spatialReference of the view must be set match their
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/layers/support/TileInfo/">tileInfo's</a> spatial reference.
    ///     Switching spatial reference with an <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/geometry/SpatialReference/#imageCoordinateSystem">imageCoordinateSystem</a>
    ///     is not supported.
    ///     see <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#spatialReferenceLocked">spatialReferenceLocked</a>
    ///     <para>example</para>
    ///     <code>
    ///     const viewElement = document.querySelector("arcgis-map");
    ///     // check if the projectOperator is loaded
    ///     if (!projectOperator.isLoaded()) {
    ///     // load the projectOperator if it is not loaded
    ///     projectOperator.load().then(() =&gt; {
    ///     // change the spatial reference of the map component to equal earth projection
    ///     viewElement.spatialReference = new SpatialReference({
    ///     wkid: 54035 //equal earth projection
    ///     });
    ///     });
    ///     } else {
    ///     // the projectOperator is already loaded.
    ///     // change the spatial reference of the view to equal earth projection
    ///     viewElement.spatialReference = new SpatialReference({
    ///     wkid: 54035 //equal earth projection
    ///     });
    ///     }
    ///     </code>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public SpatialReference? SpatialReference { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.timeextent-property">GeoBlazor Docs</a>
    ///     The view's time extent. Time-aware layers display their temporal data that falls within
    ///     the view's time extent. Setting the view's time extent is similar to setting the spatial
    ///     extent because once the time extent is set, the
    ///     view updates automatically to conform to the change.
    ///     since 4.12
    ///     <para>example</para>
    ///     <code>
    ///     // Create a csv layer from an online spreadsheet.
    ///     const csvLayer = new CSVLayer({
    ///     url: "http://test.com/daily-magazines-sold-in-new-york.csv",
    ///     timeInfo: {
    ///     startField: "SaleDate" // The csv field contains date information.
    ///     }
    ///     });
    ///     viewElement.map.add(csvLayer);
    ///     viewElement.timeExtent = {
    ///     start: new Date("2019, 2, 24"),
    ///     end: new Date("2019, 2, 31")
    ///     };
    ///     </code>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public TimeExtent? TimeExtent { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.map#map.zoom-property">GeoBlazor Docs</a>
    ///     Represents the level of detail (LOD) at the center of the map.
    ///     A zoom level (or scale) is a number that defines how large or small the contents of a map appear in a Map component.
    ///     Zoom level is a number usually between 0 (global view) and 23 (very detailed view) and is used as a shorthand for predetermined scale values.
    ///     A value of -1 means the map has no LODs.
    ///     When setting the zoom value, the component converts it to the corresponding scale, or interpolates it if the zoom is a fractional number.
    ///     Setting the zoom immediately changes the current view. For animating the view, see this component's <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-map/#goTo">goTo()</a> method.
    ///     Setting this property in conjunction with <c>center</c> is a convenient way to set the initial extent of the view.
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Zoom { get; set; }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.views.mapview#mapview.popupenabled-property">GeoBlazor Docs</a>
    ///     Controls whether the popup opens when users click on the view.
    ///     When <c>true</c>, a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Popup/">Popup</a> instance is created
    ///     and assigned to <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/PopupView/#popup">popup</a> the first time the user clicks on the view,
    ///     unless <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/PopupView/#popup">popup</a> is <c>null</c>. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/PopupView/#popup">popup</a> then processes the click event.
    ///     When <c>false</c>, the click event is ignored and <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/PopupView/#popup">popup</a> is not created for features but will open for other
    ///     scenarios that use a popup, such as displaying Search results.
    ///     default true
    ///     since 4.27
    ///     see <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/PopupView/#popup">popup</a>
    ///     see <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/PopupView/#openPopup">openPopup()</a>
    ///     <para>example</para>
    ///     <code>
    ///     // Disable the popup from automatically appearing and
    ///     // open the popup manually using a click event.
    ///     view.popupEnabled = false;
    ///     view.on("click", (event)=&gt; {
    ///     view.openPopup({
    ///     // Set properties for the manually opened popup
    ///     ...
    ///     });
    ///     });
    ///     </code>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public bool? PopupEnabled { get; set; }

    #endregion


    #region Public Properties

    /// <summary>
    ///     The reference to geoBlazor.ts from .NET
    /// </summary>
    [Obsolete("Use CoreJsModule instead.")]
    public IJSObjectReference? ViewJsModule => CoreJsModule;

    /// <summary>
    ///     The collection of <see cref="Widget" />s in the view. <see cref="View" /> exposes it publicly as
    ///     <c>Widgets</c>, a name a <see cref="WebDocument2D" /> already uses for a different type.
    /// </summary>
    protected IReadOnlyCollection<Widget> RootWidgets => _widgets;

    /// <summary>
    ///     The widget that declared a root-owned zoom control, or null when the default control is showing.
    ///     Derived on demand rather than cached, so toggling <see cref="ShowZoomWidget" /> and registering or
    ///     removing a widget can never leave the root rendering a stale claimant's identity.
    /// </summary>
    protected Widget? RootZoomWidget => ShowZoomWidget ? Claimant<ZoomWidget>() : null;

    /// <summary>
    ///     The widget that declared a root-owned navigation toggle, or null when the default control is showing.
    /// </summary>
    protected Widget? RootNavigationToggleWidget =>
        ShowNavigationToggleWidget && RendersNavigationToggleControl ? Claimant<NavigationToggleWidget>() : null;

    /// <summary>
    ///     Whether this root renders a navigation toggle at all. The control is scene-only, so a
    ///     <see cref="NavigationToggleWidget" /> declared on a 2D root keeps rendering its own element instead of
    ///     suppressing it and leaving nothing behind.
    /// </summary>
    protected virtual bool RendersNavigationToggleControl => false;

    /// <summary>
    ///     Splatted on a root-owned element when no widget declared one, so the markup does not branch on null.
    /// </summary>
    protected static readonly Dictionary<string, object?> NoAdditionalAttributes = [];

    /// <summary>
    ///     The id of the root-owned zoom element. A declaring widget's own id is reused so the generated
    ///     JavaScript, which looks widgets up by <c>widget-component-{id}</c>, finds the root's element.
    /// </summary>
    protected string ZoomControlElementId => ControlElementId(RootZoomWidget, "zoom");

    /// <summary>
    ///     The id of the root-owned navigation toggle element, on the same contract as the zoom element.
    /// </summary>
    protected string NavigationToggleControlElementId => ControlElementId(RootNavigationToggleWidget, "navigation");

    /// <summary>
    ///     Two controls on one root must not share a fallback id, so the kind is part of the default.
    /// </summary>
    private string ControlElementId(Widget? claimant, string kind) =>
        claimant is null ? $"widget-component-{ViewId}-{kind}" : $"widget-component-{claimant.Id}";

    /// <summary>
    ///     An instance of a <see cref="Map" /> object to display in the view.
    /// </summary>
    /// <remarks>
    ///     Required on a render root. It is deliberately not marked with <see cref="RequiredPropertyAttribute" />,
    ///     because reflection would then demand it of every <see cref="Map" /> nested in a view as well.
    ///     <see cref="ValidateRequiredChildren" /> enforces it for render roots instead.
    /// </remarks>
    [JsonConverter(typeof(MapConverter))]
    public Map? Map { get; protected set; }

    /// <summary>
    ///     A boolean flag to indicate that the map extent has been modified in JavaScript, and therefore should not be
    ///     replaced by a runtime <c>SetExtent</c> call until <see cref="Refresh" /> is called
    /// </summary>
    /// <remarks>
    ///     Markup is not gated by this flag. A page re-sends its declared view values on every render, so JavaScript
    ///     applies one only when it differs from the previous render (<c>Scripts/declaredViewParameters.ts</c>). An
    ///     unchanged declaration therefore cannot fight what the user did, and a changed one is a deliberate request
    ///     that must apply. Gating markup on this flag left a view unable to take a new center, zoom, rotation, or tilt
    ///     for the rest of the session after a single pan.
    /// </remarks>
    public bool ExtentChangedInJs { get; set; }

    #endregion


    #region Internal Properties

    /// <summary>
    ///     Surfaces errors to the UI for easy debugging of issues.
    /// </summary>
    protected string? ErrorMessage { get; set; }

    /// <summary>
    ///     The ArcGIS Api Token/Key or OAuth Token
    /// </summary>
    protected string? ApiKey
    {
        get => AuthenticationManager.ApiKey;
        set => AuthenticationManager.ApiKey = value;
    }

    /// <summary>
    ///     The ArcGIS AppId for OAuth2 login
    /// </summary>
    protected string? AppId
    {
        get => AuthenticationManager.AppId;
        set => AuthenticationManager.AppId = value;
    }

    #endregion


    #region EventHandlers

    /// <summary>
    ///     Surfaces JavaScript errors to the .NET Code for debugging.
    /// </summary>
    /// <param name="error">
    ///     The original Javascript error.
    /// </param>
    /// <remarks>
    ///     Unhandled errors are logged and shown in the view's message overlay. They are deliberately not
    ///     rethrown: an exception escaping a <see cref="JSInvokableAttribute" /> callback is unhandled on the
    ///     Blazor Server circuit, so a single non-fatal ArcGIS warning would tear down the entire page.
    ///     Set <see cref="OnJavascriptErrorHandler" /> or <see cref="OnExceptionHandler" /> to take over.
    /// </remarks>
    [JSInvokable]
    public async Task OnJavascriptError(JavascriptError error)
    {
        if (IsDisposed) return;

        var exception = new JavascriptException(error);

        bool handled = false;

        if (OnJavascriptErrorHandler is not null)
        {
            await OnJavascriptErrorHandler(exception);
            handled = true;
        }

        if (OnExceptionHandler is not null)
        {
            handled = await OnExceptionHandler(exception);
        }

        if (handled)
        {
            return;
        }

        Console.WriteLine(exception);
#if DEBUG
        ErrorMessage = error.Message?.Replace("\n", "<br>") ?? error.Stack;
#else
        ErrorMessage = "An error occurred. See the browser console for details.";
#endif
        await InvokeAsync(StateHasChanged);
    }

    /// <summary>
    ///     JS-Invokable method to generate a new GUID Id
    /// </summary>
    [JSInvokable]
    public string GetId()
    {
        return Guid.NewGuid().ToString();
    }

    /// <summary>
    ///     JS-Invokable method that registers or refreshes a graphic that JavaScript added to a GraphicsLayer. The
    ///     Sketch widget is the main producer: it draws straight into the layer in JavaScript, so this is the only
    ///     way the layer's C# <see cref="GraphicsLayer.Graphics" /> learns about the graphic.
    /// </summary>
    /// <param name="graphicArgument">
    ///     The graphic, already carrying the GeoBlazor id of the layer it belongs to. It travels in the same
    ///     event-argument envelope the generated event handlers use, because an <see cref="IJSStreamReference" />
    ///     cannot be passed to JavaScript-Invokable methods as an argument: the interop serializer rejects it, which
    ///     is why the previous stream-reference parameter made every registration fail silently.
    /// </param>
    [JSInvokable]
    public async Task RegisterGraphicFromJs(JsEventArgument graphicArgument)
    {
        if (IsDisposed || Map is null)
        {
            // A streamed argument is single-use: skipping the payload must release the browser's bytes.
            await graphicArgument.ReleaseAsync();

            return;
        }

        Graphic? graphic = await graphicArgument.ReadAsync<Graphic?>();

        if (graphic is null || FindGraphicsLayer(graphic.LayerId) is not { } graphicsLayer) return;

        graphicsLayer.RegisterExistingGraphicsFromJavaScript([graphic]);
    }

    /// <summary>
    ///     JS-Invokable method that removes graphics JavaScript removed from a GraphicsLayer, so the layer's C#
    ///     <see cref="GraphicsLayer.Graphics" /> stops reporting them. The Sketch widget's delete is the main
    ///     producer.
    /// </summary>
    /// <param name="layerId">The GeoBlazor id of the <see cref="GraphicsLayer" /> the graphics left.</param>
    /// <param name="graphicIds">The GeoBlazor ids of the removed graphics.</param>
    [JSInvokable]
    public void UnregisterGraphicsFromJs(string layerId, string[] graphicIds)
    {
        if (IsDisposed || graphicIds.Length == 0) return;

        if (FindGraphicsLayer(layerId) is not { } graphicsLayer) return;

        graphicsLayer.UnregisterExistingGraphicsFromJavaScript(graphicIds);
    }

    /// <summary>
    ///     JS-Invokable method that reconciles a layer's C# <see cref="GraphicsLayer.Graphics" /> with the graphics
    ///     JavaScript now reports on it, dropping every entry JavaScript no longer holds. The Sketch widget's undo
    ///     and redo change the layer without naming the graphics involved, so the whole set is reconciled.
    /// </summary>
    /// <param name="layerId">The GeoBlazor id of the <see cref="GraphicsLayer" /> that changed.</param>
    /// <param name="presentGraphicIds">The GeoBlazor ids of the graphics the layer now holds.</param>
    [JSInvokable]
    public void PruneGraphicsFromJs(string layerId, string[] presentGraphicIds)
    {
        if (IsDisposed) return;

        if (FindGraphicsLayer(layerId) is not { } graphicsLayer) return;

        graphicsLayer.RetainOnlyExistingGraphicsFromJavaScript(presentGraphicIds);
    }

    /// <summary>
    ///     Resolves a GeoBlazor layer id to the matching <see cref="GraphicsLayer" /> among the map's layers.
    /// </summary>
    /// <remarks>
    ///     The lookup walks into <see cref="GroupLayer" /> children, because a Sketch can draw into a graphics layer
    ///     the group holds, and that graphics layer is not one of the map's own layers.
    /// </remarks>
    private GraphicsLayer? FindGraphicsLayer(Guid? layerId)
    {
        if (layerId is null || Map?.Layers is null) return null;

        return FindLayer(Map.Layers, layerId.Value, []) as GraphicsLayer;
    }

    /// <summary>
    ///     Finds a layer by GeoBlazor id anywhere in the layer tree, following group layers down.
    /// </summary>
    /// <param name="layers">The layers to search.</param>
    /// <param name="layerId">The GeoBlazor id of the layer to find.</param>
    /// <param name="openedLayers">
    ///     The layers this search has already opened. A group cannot hold itself in a sound tree, but a hand-built
    ///     one can, and an unguarded walk would never return.
    /// </param>
    private static Layer? FindLayer(IEnumerable<Layer>? layers, Guid layerId, HashSet<Layer> openedLayers)
    {
        if (layers is null) return null;

        foreach (Layer layer in layers)
        {
            if (!openedLayers.Add(layer)) continue;

            if (layer.Id == layerId) return layer;

            if (layer is GroupLayer group && FindLayer(group.Layers, layerId, openedLayers) is { } nested)
            {
                return nested;
            }
        }

        return null;
    }

    /// <summary>
    ///     Resolves a GeoBlazor layer id, as a string, to the matching <see cref="GraphicsLayer" /> among the map's
    ///     layers.
    /// </summary>
    private GraphicsLayer? FindGraphicsLayer(string? layerId)
    {
        return Guid.TryParse(layerId, out Guid parsedLayerId) ? FindGraphicsLayer(parsedLayerId) : null;
    }

    /// <summary>
    ///     JS-Invokable method to return the current event rate limit in milliseconds, which is used to throttle the return of events such as OnDrag, OnPointerMove, OnMouseWheel, OnResize, and OnExtentChanged.
    /// </summary>
    [JSInvokable]
    public long GetRateLimitInMilliseconds()
    {
        return EventRateLimitInMilliseconds;
    }

    /// <summary>
    ///     Implement this handler in your calling code to catch and handle Javascript errors.
    /// </summary>
    [Parameter]
    [JsonIgnore]
    public Func<JavascriptException, Task>? OnJavascriptErrorHandler { get; set; }

    /// <summary>
    ///     Handles any runtime exceptions instead of throwing. Return a boolean to indicate if the exception was handled (true) or should still throw (false).
    /// </summary>
    [Parameter]
    [JsonIgnore]
    public Func<Exception, Task<bool>>? OnExceptionHandler { get; set; }

    /// <summary>
    ///     JS-Invokable callback that signifies when the view is created but not yet fully rendered.
    /// </summary>
    /// <param name="buildId">The build this report belongs to.</param>
    /// <param name="retry">
    ///     True when the invalid-view retry starts, which arms a fresh deadline for that retry.
    /// </param>
    /// <returns>True when this report belongs to the current live build; otherwise false.</returns>
    [JSInvokable]
    [EditorBrowsable(EditorBrowsableState.Never)]
    public async Task<bool> OnJsViewInitialized(long buildId, bool retry = false)
    {
        if (IsDisposed || buildId != _currentBuildId || _buildTimeoutSource is not { IsCancellationRequested: false })
        {
            return false;
        }

        if (retry)
        {
            // The invalid-view retry starts after the first view's report stopped the build's clock.
            // Arm the retry's own deadline with the same configured timeout.
            _buildTimeoutSource.CancelAfter(MapRenderTimeoutInMilliseconds);

            return true;
        }

        // The view exists, so the render timeout has done its job. Layer loading after this point can outlast it on
        // a slow client, and canceling then left the view drawing in JavaScript after C# had logged a failed build.
        // Only the timer stops: a re-render or disposal still cancels the build through the same source.
        _buildTimeoutSource.CancelAfter(System.Threading.Timeout.Infinite);

        await OnViewInitialized.InvokeAsync();

        return true;
    }

    /// <summary>
    ///     Event triggered when the JS view is created, but before the full map is rendered.
    /// </summary>
    [Parameter]
    public EventCallback OnViewInitialized { get; set; }

    /// <summary>
    ///     JS-Invokable method to return when the map view is fully rendered.
    /// </summary>
    [JSInvokable]
    public async Task OnJsViewRendered()
    {
        if (IsDisposed || _waitingForRender) return;

        _waitingForRender = true;

        while (!MapRendered)
        {
            // wait for the RenderView method to complete
            await Task.Delay(50);
        }

        await OnViewRendered.InvokeAsync(ViewId);
        _waitingForRender = false;
    }

    /// <summary>
    ///     Handler delegate for when the map view is fully rendered. Must return a <see cref="Task" />.
    /// </summary>
    [Parameter]
    public EventCallback<Guid> OnViewRendered { get; set; }

    /// <summary>
    ///     JS-Invokable method to return when the map view Spatial Reference changes.
    /// </summary>
    /// <param name="spatialReference">
    ///     The new <see cref="SpatialReference" />
    /// </param>
    [JSInvokable]
    public async Task OnJsSpatialReferenceChanged(SpatialReference spatialReference)
    {
        if (IsDisposed) return;

        await OnSpatialReferenceChanged.InvokeAsync(spatialReference);
    }

    /// <summary>
    ///     Compatibility callback forwarding to <see cref="OnJsSpatialReferenceChanged" />.
    /// </summary>
    [Obsolete("Use OnJsSpatialReferenceChanged instead.")]
    [CodeGenerationIgnore]
    [JSInvokable]
    public Task OnJavascriptSpatialReferenceChanged(SpatialReference spatialReference)
    {
        return OnJsSpatialReferenceChanged(spatialReference);
    }

    /// <summary>
    ///     Handler delegate for the view's Spatial Reference changing.
    /// </summary>
    [Parameter]
    public EventCallback<SpatialReference> OnSpatialReferenceChanged { get; set; }

    /// <summary>
    ///     JS-Invokable method to return when the map view Extent changes.
    /// </summary>
    [JSInvokable]
    public async Task OnJavascriptExtentChanged(Extent extent, Point? center, double zoom, double scale,
        double? rotation = null, double? tilt = null)
    {
        if (IsDisposed) return;

        // if extents are set, but don't match, that means the change was done JS-side
        if (Extent is not null && !extent.Equals(Extent))
        {
            ExtentChangedInJs = true;
        }

        Extent = extent;

        if (center is not null)
        {
            Center = center;
        }

        ApplyViewState(rotation, tilt);
        Zoom = zoom;
        Scale = scale;
        await OnExtentChanged.InvokeAsync(extent);
    }

    /// <summary>
    ///     Copies the dimension-specific part of a JavaScript extent change onto the component. A 2D view takes
    ///     <paramref name="rotation" />, a 3D view takes <paramref name="tilt" /> and the elevation of the new center.
    /// </summary>
    protected virtual void ApplyViewState(double? rotation, double? tilt)
    {
    }

    /// <summary>
    ///     Copies the dimension-specific part of a view extent change that JavaScript returned from a setter, such
    ///     as a <see cref="ViewExtentUpdate.Rotation" /> for a 2D view or a <see cref="ViewExtentUpdate.Tilt" /> for a
    ///     3D view.
    /// </summary>
    protected virtual void ApplyViewState(ViewExtentUpdate change)
    {
    }

    /// <summary>
    ///     Handler delegate for the view's Extent changing.
    /// </summary>
    [Parameter]
    public EventCallback<Extent> OnExtentChanged { get; set; }


    /// <summary>
    ///     JavaScript-Invokable Method for internal use only.
    /// </summary>
    [JSInvokable]
    public async Task OnJsViewLayerViewCreate(JsEventArgument jsEventArgument)
    {
        if (IsDisposed) return;

        // ArcGIS keeps raising layer view events while the view is busy. A re-render cancels and replaces
        // CancellationTokenSource (it rebuilds the imported layers), and disposal cancels it too, for
        // example when the user navigates away mid-load. An event in flight at that moment is stale: the
        // cancellation is expected, so end quietly instead of surfacing it to the browser as an unhandled
        // JS-interop exception. Any other cancellation still propagates.
        CancellationToken cancellationToken = CancellationTokenSource.Token;
        LayerViewCreateEvent? createEvent;

        try
        {
            // Only the load and wiring run under the guard. The guarded awaits are the single-use stream read and
            // the getJsComponent interop call, and both report a re-render or disposal cancellation as the event
            // going stale.
            createEvent = await WireLayerViewCreate(jsEventArgument, cancellationToken);
        }
        catch (OperationCanceledException exception) when (IsExpectedCancellation(exception, cancellationToken))
        {
            // stale event: see above
            return;
        }

        // The continuation above runs on the renderer's synchronization context, so a re-render or disposal can
        // land between the wiring returning and this dispatch. Re-apply the same staleness rule here, at the last
        // moment before any consumer sees the event.
        if (createEvent is null || IsStale(cancellationToken)) return;

        try
        {
            await DispatchLayerViewCreate(createEvent);
        }
        catch (OperationCanceledException exception) when (exception.CancellationToken == cancellationToken)
        {
            // The staleness rule is token identity, not inside-or-outside the guard: a consumer's awaited work can
            // run on the view's own token, so a cancellation carrying that token ends quietly here too. Every other
            // cancellation - the consumer's own token, or a token-less one it constructed itself - still surfaces.
            // Known limit: a consumer that links the view token into its own CancellationTokenSource gets a
            // different token back from that source, so such a cancellation surfaces instead of being mistaken
            // for the view's own.
        }
    }

    /// <summary>
    ///     Reads the event, wires its layer view to this view, and matches the layer it names against the map, so
    ///     the instance a consumer receives answers its own JS getters and methods.
    /// </summary>
    /// <returns>
    ///     The wired event to dispatch, or null when the event went stale while it was being wired and must not be
    ///     dispatched at all.
    /// </returns>
    private async Task<LayerViewCreateEvent?> WireLayerViewCreate(JsEventArgument jsEventArgument,
        CancellationToken cancellationToken)
    {
        // IJSStreamReference yields a SINGLE-USE stream, so it must be read exactly once. The
        // internal event carries every field we need (Layer, LayerView, IsBasemapLayer,
        // IsReferenceLayer) for both wiring/matching and the consumer dispatch after this returns.
        LayerViewCreateInternalEvent? layerViewCreateEvent =
            await jsEventArgument.ReadAsync<LayerViewCreateInternalEvent?>();

        if (layerViewCreateEvent is null || IsStale(cancellationToken)) return null;

        LayerView? layerView = layerViewCreateEvent.LayerView;

        // Wire the deserialized LayerView (and its Layer) up to the JS interop modules and this
        // View BEFORE it is handed to a consumer. Without this, the LayerView's CoreJsModule is
        // null and its lazy JsComponentReference lookup never runs, so every JS getter/method
        // returns null or throws.
        if (layerView is not null)
        {
            layerView.UpdateGeoBlazorReferences(CoreJsModule!, ViewReference, this, layerViewCreateEvent.Layer);
        }

        Layer? createdLayer = layerViewCreateEvent.IsBasemapLayer
            ? Map?.Basemap?.BaseLayers?.FirstOrDefault(l => l.Id == layerViewCreateEvent.Layer?.Id)
            : layerViewCreateEvent.IsReferenceLayer
                ? Map?.Basemap?.ReferenceLayers?.FirstOrDefault(l => l.Id == layerViewCreateEvent.Layer?.Id)
                : Map?.Layers?.FirstOrDefault(l => l.Id == layerViewCreateEvent.Layer?.Id)
                ?? (Map?.Layers?.OfType<ILayersMixin>() ?? new List<ILayersMixin>())
                    // ReSharper disable once ConditionalAccessQualifierIsNonNullableAccordingToAPIContract - disable for safety on deserialization
                    .Select(g => g.Layers?.FirstOrDefault(sl => sl?.Id == layerViewCreateEvent.Layer?.Id))
                    .FirstOrDefault(l => l is not null);

        if (createdLayer is not null) // layer already exists in GeoBlazor
        {
            createdLayer.LayerView = layerView;
            createdLayer.Loaded = true;

            if (layerViewCreateEvent.Layer is not null)
            {
                createdLayer.CopyProperties(layerViewCreateEvent.Layer!);
                await createdLayer.RetainReadbackRegistrationsAsync();
                await createdLayer.UpdateFromJavaScript(layerViewCreateEvent.Layer!);
            }

            if (layerView is not null)
            {
                layerView.Layer = createdLayer;
            }
        }
        else // this should be a web-hosted layer that came via JS
        {
            Layer? layer = layerViewCreateEvent.Layer;

            if (layer is not null)
            {
                layer.LayerView = layerView;
                layer.UpdateGeoBlazorReferences(CoreJsModule!, ViewReference, this);
                layer.JsComponentReference ??= await CoreJsModule!.InvokeAsync<IJSObjectReference?>(
                    "getJsComponent", cancellationToken, layer.Id);

                // a re-render that landed during the call has already cleared the imported layers
                if (IsStale(cancellationToken)) return null;

                layer.Imported = true;
                layer.Loaded = true;

                if (layerView is not null)
                {
                    layerView.Layer = layer;
                }

                if (layerViewCreateEvent.IsBasemapLayer)
                {
                    if (Map?.Basemap is not null)
                    {
#pragma warning disable BL0005
                        Map!.Basemap!.BaseLayers ??= [];
                        Map.Basemap.BaseLayers = [.. Map.Basemap.BaseLayers, layer];
                    }
                }
                else if (layerViewCreateEvent.IsReferenceLayer)
                {
                    if (Map?.Basemap is not null)
                    {
                        Map!.Basemap!.ReferenceLayers ??= [];
                        Map.Basemap.ReferenceLayers = [.. Map.Basemap.ReferenceLayers, layer];
                    }
                }
                else
                {
                    if (Map is not null)
                    {
                        Map!.Layers ??= [];
                        Map!.Layers = [.. Map.Layers, layer];
                    }
                }
#pragma warning restore BL0005
            }
        }

        if (IsStale(cancellationToken)) return null;

        // The public event is constructed from the Layer/LayerView that were wired and matched above, so
        // getters and methods invoked on the LayerView the consumer captures resolve their underlying JS
        // component correctly. Prefer the matched GeoBlazor layer (`createdLayer`) when it exists: the
        // JS-derived `layerViewCreateEvent.Layer` is built from the underlying ArcGIS layer's runtime
        // `type`, which can differ from the declared subclass (e.g. an OpenStreetMapLayer with a custom
        // UrlTemplate is realized as a WebTileLayer, so its `type` is 'web-tile'). Dispatching the matched
        // instance preserves the declared type for consumers doing `is`/pattern matches.
        Layer? dispatchLayer = createdLayer ?? layerViewCreateEvent.Layer;

        return new LayerViewCreateEvent(dispatchLayer!, layerView!);
    }

    /// <summary>
    ///     Hands the wired event to consumers through the LayerviewCreate event members the generator emits on the
    ///     concrete view. The caller owns what a cancellation means: only the one carrying the view's own token is
    ///     the re-render or disposal that ended the event in flight, and a consumer's own cancellation surfaces.
    /// </summary>
    private async Task DispatchLayerViewCreate(LayerViewCreateEvent createEvent)
    {
        // ArcGIS 5.x renamed this event to `view-layerview-create` and moved it off `View` onto
        // `MapView`/`SceneView`, so `OnViewLayerviewCreate`, `OnViewLayerviewCreateFunction`, and
        // `HasViewLayerviewCreateListener` are declared there and are reached through the two abstract members
        // below. The hydration runs once in the caller instead of once per view subclass, and the single-use
        // stream is still read only once because this dispatch takes the already-deserialized, already-wired
        // event object rather than a stream reference.
        if (LayerviewCreateEventFunction is not null)
        {
            await LayerviewCreateEventFunction(createEvent);
        }

        if (LayerviewCreateEventCallback.HasDelegate)
        {
            await LayerviewCreateEventCallback.InvokeAsync(createEvent);
        }
    }

    /// <summary>
    ///     True when the view was disposed or re-rendered after a layer view event started, so the
    ///     event no longer matches the view's current state.
    /// </summary>
    private bool IsStale(CancellationToken eventToken) => IsDisposed || eventToken.IsCancellationRequested;

    /// <summary>
    ///     True when a cancellation belongs to the stale event rather than to work the event merely awaited.
    ///     This guard covers only the load and wiring, so it never sees a consumer callback's cancellation: the
    ///     dispatch applies the narrower rule of token identity with the view's own token. A token-less cancellation
    ///     is how an abandoned stream read or JS interop call reports that it stopped, which the re-render or
    ///     disposal caused, so it ends quietly too. A cancellation raised on a different token came from whoever
    ///     started that work - a timeout of its own, for example - so it surfaces.
    /// </summary>
    private bool IsExpectedCancellation(OperationCanceledException exception, CancellationToken eventToken)
    {
        if (!IsStale(eventToken)) return false;

        return !exception.CancellationToken.CanBeCanceled || exception.CancellationToken == eventToken;
    }

    /// <summary>
    ///     The generator-emitted <c>LayerviewCreate</c> <see cref="EventCallback{T}" /> of the concrete view
    ///     (<see cref="MapView" /> or <see cref="SceneView" />). ArcGIS 5.x declares the event only on those
    ///     types, so the shared handler in this class cannot reference the generated member directly.
    /// </summary>
    protected virtual EventCallback<LayerViewCreateEvent> LayerviewCreateEventCallback => default;

    /// <summary>
    ///     The generator-emitted delegate form of the concrete view's <c>LayerviewCreate</c> event. Invoked in
    ///     addition to <see cref="LayerviewCreateEventCallback" />, matching the generated event handlers.
    /// </summary>
    protected virtual Func<LayerViewCreateEvent, Task>? LayerviewCreateEventFunction => null;

    /// <summary>
    ///     Set this parameter to limit the rate at which recurring events are returned. Applies to <c>OnDrag</c>, <c>OnPointerMove</c>, <c>OnMouseWheel</c>, <c>OnResize</c>, and <see cref="OnExtentChanged" />
    /// </summary>
    [Parameter]
    public int EventRateLimitInMilliseconds { get; set; } = 100;

    /// <summary>
    ///    Optional setting to control the number of graphics that are serialized in a single chunk. Tuning this value might help with performance when adding large graphic sets.
    /// </summary>
    [Parameter]
    public int? GraphicSerializationChunkSize { get; set; }

    /// <summary>
    ///     The maximum size of query results that will be returned in a stream. Note that setting this to a smaller value might create errors in query returns.
    ///     Defaults to <see cref="JsSyncManager.DefaultMaxPayloadSize" />, read when the component is constructed.
    /// </summary>
    [Parameter]
    public long QueryResultsMaxSizeLimit { get; set; } = JsSyncManager.DefaultMaxPayloadSize;

    /// <summary>
    ///     The maximum time in milliseconds that the map view will wait for JavaScript to report the view initialized
    ///     (see <see cref="OnViewInitialized" />) before timing out and canceling the build. The clock stops at that
    ///     report, before the map's layers are added, so layer loading is not timed.
    /// </summary>
    [Parameter]
    public int MapRenderTimeoutInMilliseconds { get; set; } = 60_000;

    /// <summary>
    ///     For internal use only, this looks up a missing <see cref="DotNetObjectReference"/> for a <see cref="PopupTemplate"/> and returns it to JavaScript.
    /// </summary>
    [JSInvokable]
    public DotNetObjectReference<MapComponent>? GetDotNetPopupTemplateObjectReference(Guid popupTemplateId)
    {
        if (IsDisposed) return null;

        return EnumeratePopupTemplates()
            .FirstOrDefault(t => t.Id == popupTemplateId)
            ?.DotNetComponentReference;
    }

    /// <summary>
    ///     For internal use only, this looks up a missing <see cref="DotNetObjectReference"/> for an <see cref="ActionBase"/> and returns it to JavaScript.
    /// </summary>
    [JSInvokable]
    public DotNetObjectReference<MapComponent>? GetDotNetActionObjectReference(Guid actionId)
    {
        if (IsDisposed) return null;

        return EnumeratePopupTemplates()
            .SelectMany(t => t.Actions ?? [])
            .FirstOrDefault(a => a.Id == actionId)
            ?.DotNetComponentReference;
    }

    /// <summary>
    ///     For internal use only, this looks up a missing <see cref="DotNetObjectReference"/> for a popup
    ///     <see cref="Content" /> component, such as a <see cref="CustomContent" /> whose creator is a C# function,
    ///     and returns it to JavaScript.
    /// </summary>
    /// <remarks>
    ///     A component's own reference rides along on the JSON path only. Content that reaches JavaScript through
    ///     the protobuf channel (a <see cref="Graphic" />'s popup template) carries no reference, so the creator
    ///     callback has nowhere to land until JavaScript asks for one.
    /// </remarks>
    [JSInvokable]
    public DotNetObjectReference<MapComponent>? GetDotNetPopupContentObjectReference(Guid contentId)
    {
        if (IsDisposed) return null;

        return EnumeratePopupTemplates()
            .SelectMany(t => t.Content?.Contents ?? [])
            .FirstOrDefault(c => c.Id == contentId)
            ?.DotNetComponentReference;
    }

    /// <summary>
    ///     Every popup template this view can reach: on a declared graphic, on a layer, on a layer's own
    ///     client-side features, or on a graphics layer's graphics. The three object-reference lookups above
    ///     search the same set, so they share this walk rather than repeating it.
    /// </summary>
    private IEnumerable<PopupTemplate> EnumeratePopupTemplates()
    {
        foreach (Graphic graphic in DeclaredGraphics ?? [])
        {
            if (graphic.PopupTemplate is not null)
            {
                yield return graphic.PopupTemplate;
            }
        }

        if (Map?.Layers is null)
        {
            yield break;
        }

        foreach (Layer layer in Map.Layers)
        {
            switch (layer)
            {
                case FeatureLayer featureLayer:
                    if (featureLayer.PopupTemplate is not null)
                    {
                        yield return featureLayer.PopupTemplate;
                    }

                    if (featureLayer.Source is not null)
                    {
                        foreach (Graphic graphic in featureLayer.Source)
                        {
                            if (graphic.PopupTemplate is not null)
                            {
                                yield return graphic.PopupTemplate;
                            }
                        }
                    }

                    break;
                case GraphicsLayer graphicsLayer:
                    foreach (Graphic graphic in graphicsLayer.Graphics)
                    {
                        if (graphic.PopupTemplate is not null)
                        {
                            yield return graphic.PopupTemplate;
                        }
                    }

                    break;
                case IPopupTemplateLayer templateLayer:
                    if (templateLayer.PopupTemplate is not null)
                    {
                        yield return templateLayer.PopupTemplate;
                    }

                    break;
            }
        }
    }

    #endregion


    #region Public Methods

    /// <inheritdoc />
    public override async ValueTask Refresh()
    {
        if (!IsRenderRoot)
        {
            await base.Refresh();

            return;
        }

        NeedsRender = true;
        ExtentSetByCode = false;
        ExtentChangedInJs = false;
        await InvokeAsync(StateHasChanged);
    }

    /// <summary>
    ///     Manually loads and renders the View, if the consumer has also set <see cref="LoadOnRender" /> to false.
    ///     If <see cref="LoadOnRender" /> is true, this method will function the same as <see cref="Refresh" />.
    /// </summary>
    public void Load()
    {
        ThrowIfNotRenderRoot();

        _renderCalled = true;
        NeedsRender = true;
        InvokeAsync(StateHasChanged);
    }

    /// <summary>
    ///     Adds a collection of <see cref="Graphic" />s to the current view
    /// </summary>
    public async Task AddGraphics(IEnumerable<Graphic> graphics, CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        AllowRender = false;
        var newGraphics = graphics.ToList();
        _graphics.UnionWith(newGraphics);

        foreach (Graphic graphic in newGraphics)
        {
            graphic.View = ViewReference;
            graphic.Parent = this;
            graphic.AllowRender = false;
        }

        OnRuntimeGraphicsChanged();

        if (CoreJsModule is null || !MapRendered) return;

        int chunkSize = GraphicSerializationChunkSize ?? (IsHybrid ? 100 : 200);
        IJSObjectReference abortSignal = await AbortManager!.CreateAbortSignal(cancellationToken);

        if (IsWebAssembly)
        {
            for (var index = 0; index < newGraphics.Count; index += chunkSize)
            {
                int skip = index;

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    return;
                }

                GraphicCollectionSerializationRecord collection =
                    new([.. newGraphics.Skip(skip).Take(chunkSize).Select(g => g.ToProtobuf())]);
                MemoryStream ms = new();
                Serializer.Serialize(ms, collection);

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    await ms.DisposeAsync();

                    return;
                }

                ms.Seek(0, SeekOrigin.Begin);

                ((IJSInProcessObjectReference)CoreJsModule).InvokeVoid("addGraphicsSynchronously",
                    ms.ToArray(), ViewId, null);
                await ms.DisposeAsync();
                await Task.Delay(1, cancellationToken);
            }
        }
        else if (IsHybrid)
        {
            // MAUI at least on windows seems to occasionally throw an exception when adding graphics from multiple threads
            for (var index = 0; index < newGraphics.Count; index += chunkSize)
            {
                int skip = index;

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    return;
                }

                GraphicCollectionSerializationRecord collection = new([
                    .. newGraphics.Skip(skip)
                        .Take(chunkSize)
                        .Select(g => g.ToProtobuf())
                ]);
                MemoryStream ms = new();
                Serializer.Serialize(ms, collection);

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    await ms.DisposeAsync();

                    return;
                }

                ms.Seek(0, SeekOrigin.Begin);
                using DotNetStreamReference streamRef = new(ms);

                await CoreJsModule.InvokeVoidAsync("addGraphicsFromStream", cancellationToken,
                    streamRef, ViewId, abortSignal, null);
            }
        }
        else
        {
            List<Task> serializationTasks = [];

            for (var index = 0; index < newGraphics.Count; index += chunkSize)
            {
                int skip = index;

                serializationTasks.Add(Task.Run(async () =>
                {
                    if (cancellationToken.IsCancellationRequested ||
                        CancellationTokenSource.Token.IsCancellationRequested)
                    {
                        return;
                    }

                    GraphicCollectionSerializationRecord collection = new([
                        .. newGraphics.Skip(skip)
                            .Take(chunkSize)
                            .Select(g => g.ToProtobuf())
                    ]);
                    MemoryStream ms = new();
                    Serializer.Serialize(ms, collection);

                    if (cancellationToken.IsCancellationRequested ||
                        CancellationTokenSource.Token.IsCancellationRequested)
                    {
                        await ms.DisposeAsync();

                        return;
                    }

                    ms.Seek(0, SeekOrigin.Begin);
                    using DotNetStreamReference streamRef = new(ms);

                    await CoreJsModule.InvokeVoidAsync("addGraphicsFromStream", cancellationToken,
                        streamRef, ViewId, abortSignal, null);
                }, cancellationToken));
            }

            await Task.WhenAll(serializationTasks);
        }

        AllowRender = true;
    }

    /// <summary>
    ///     Adds a <see cref="Graphic" /> to the current view, or to a <see cref="GraphicsLayer" />.
    /// </summary>
    /// <param name="graphic">
    ///     The <see cref="Graphic" /> to add.
    /// </param>
    public async Task AddGraphic(Graphic graphic)
    {
        ThrowIfNotRenderRoot();

        if (!_graphics.Any(g => g.Equals(graphic)))
        {
            graphic.View = ViewReference;
            graphic.Parent = this;
            _graphics.Add(graphic);
            OnRuntimeGraphicsChanged();

            if (CoreJsModule is null) return;

            GraphicCollectionSerializationRecord collection = new([graphic.ToProtobuf()]);
            MemoryStream ms = new();
            Serializer.Serialize(ms, collection);
            ms.Seek(0, SeekOrigin.Begin);
            using DotNetStreamReference streamRef = new(ms);

            await CoreJsModule.InvokeVoidAsync("addGraphic", CancellationTokenSource.Token,
                streamRef, ViewId, null);
        }
    }

    /// <summary>
    ///     Clears all graphics from the view.
    /// </summary>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task ClearGraphics(CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        AllowRender = false;

        _graphics.Clear();
        OnRuntimeGraphicsChanged();

        if (CoreJsModule is not null)
        {
            using CancellationTokenSource linked = LinkCancellation(cancellationToken);
            await CoreJsModule!.InvokeVoidAsync("clearGraphics", linked.Token, ViewId);
        }

        AllowRender = true;
    }

    /// <summary>
    ///     Adds a layer to the current Map
    /// </summary>
    /// <param name="layer">
    ///     The layer to add
    /// </param>
    /// <param name="isBasemapLayer">
    ///     If true, adds the layer as a Basemap. If there is no Basemap yet, one will be created.
    /// </param>
    /// <param name="isBasemapReferenceLayer">
    ///     If true, adds the layer as a Basemap Reference Layer.
    /// </param>
    public async Task AddLayer(Layer layer, bool isBasemapLayer = false, bool isBasemapReferenceLayer = false)
    {
        ThrowIfNotRenderRoot();

        if (isBasemapLayer && layer.IsBasemapReferenceLayer != true)
        {
#pragma warning disable BL0005
            Map!.Basemap ??= new Basemap();

            Map.Basemap.BaseLayers ??= [];
            Map.Basemap.BaseLayers = [.. Map.Basemap.BaseLayers, layer];
            layer.Parent ??= Map.Basemap;
        }
        else if (isBasemapReferenceLayer || layer.IsBasemapReferenceLayer == true)
        {
            Map!.Basemap ??= new Basemap();
            Map.Basemap.ReferenceLayers ??= [];
            Map.Basemap.ReferenceLayers = [.. Map.Basemap.ReferenceLayers, layer];
            layer.Parent ??= Map.Basemap;
            layer.IsBasemapReferenceLayer = true;
        }
        else
        {
            Map!.Layers ??= [];
            Map.Layers = [.. Map.Layers, layer];
            layer.Parent ??= Map;
        }
#pragma warning restore BL0005

        layer.View ??= ViewReference;

        // A widget that named this layer by LayerId only learns its Layer through this call, and the caller has
        // awaited it, so the association must be in place before it returns. The JavaScript side still waits for
        // the render below: UpdateWidget defers its own push by one render cycle.
        BindWidgetsToAddedLayer(layer);

        if (CoreJsModule is null || !MapRendered)
        {
            return;
        }

        _newLayers.Add((layer, isBasemapLayer, isBasemapReferenceLayer));
        await InvokeAsync(StateHasChanged);
    }

    /// <summary>
    ///     Gives every widget that named the added layer by <see cref="MapComponent.LayerId" /> the live layer
    ///     instance, so a widget bound by id reports the same <see cref="MapComponent.Layer" /> as one bound by
    ///     reference.
    /// </summary>
    private void BindWidgetsToAddedLayer(Layer addedLayer)
    {
        foreach (Widget widget in _widgets.Where(w => w.LayerId == addedLayer.Id).ToList())
        {
            if (CoreJsModule is null)
            {
                // There is no JavaScript side yet, so there is nothing to rebuild; the id is already correct.
                widget.Layer = addedLayer;

                continue;
            }

            // Clearing first makes UpdateGeoBlazorReferences adopt this instance rather than keep an older one.
            widget.Layer = null;
            widget.UpdateGeoBlazorReferences(CoreJsModule, ViewReference, this, addedLayer);
        }
    }

    /// <summary>
    ///     Removes a layer from the current Map
    /// </summary>
    /// <param name="layer">
    ///     The layer to remove
    /// </param>
    /// <param name="isBasemapLayer">
    ///     If true, removes the layer as a Basemap
    /// </param>
    /// <param name="isReferenceLayer">
    ///     If true, removes the layer as a Basemap Reference Layer
    /// </param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task RemoveLayer(Layer layer, bool isBasemapLayer = false, bool isReferenceLayer = false,
        CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        var removed = false;

        if (isBasemapLayer && layer.IsBasemapReferenceLayer != true)
        {
            if (Map?.Basemap?.BaseLayers?.Contains(layer) == true)
            {
#pragma warning disable BL0005
                Map.Basemap.BaseLayers = [.. Map.Basemap.BaseLayers.Except([layer])];
                layer.Parent = null;
                removed = true;
            }
        }

        if (isReferenceLayer || layer.IsBasemapReferenceLayer == true)
        {
            if (Map?.Basemap?.ReferenceLayers?.Contains(layer) == true)
            {
                Map.Basemap.ReferenceLayers = [.. Map.Basemap.ReferenceLayers.Except([layer])];
                layer.Parent = null;
                removed = true;
            }
        }
        else
        {
            if (Map?.Layers?.Contains(layer) == true)
            {
                Map.Layers = [.. Map.Layers.Except([layer])];
                layer.Parent = null;
                removed = true;
            }
        }
#pragma warning restore BL0005

        if (CoreJsModule is null || !removed) return;

        using CancellationTokenSource linked = LinkCancellation(cancellationToken);
        await CoreJsModule.InvokeVoidAsync("removeLayer", linked.Token,
            layer.Id, ViewId, isBasemapLayer, isReferenceLayer);
    }

    /// <summary>
    ///     Removes a graphic from the current view.
    /// </summary>
    /// <param name="graphic">
    ///     The <see cref="Graphic" /> to remove.
    /// </param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task RemoveGraphic(Graphic graphic, CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        _graphics.Remove(graphic);
        OnRuntimeGraphicsChanged();

        if (CoreJsModule is null) return;

        using CancellationTokenSource linked = LinkCancellation(cancellationToken);
        await CoreJsModule.InvokeVoidAsync("removeGraphic", linked.Token,
            graphic.Id, ViewId);
        graphic.Parent = null;
        graphic.View = null;
    }

    /// <summary>
    ///     Removes a collection of graphics from the current view.
    /// </summary>
    /// <param name="graphics">
    ///     The <see cref="Graphic" />s to remove.
    /// </param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task RemoveGraphics(IEnumerable<Graphic> graphics, CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        AllowRender = false;
        var oldGraphics = graphics.ToList();

        foreach (Graphic graphic in oldGraphics)
        {
            _graphics.Remove(graphic);
            graphic.View = null;
            graphic.Parent = null;
        }

        OnRuntimeGraphicsChanged();

        if (CoreJsModule is null) return;

        using CancellationTokenSource linked = LinkCancellation(cancellationToken);
        await CoreJsModule.InvokeVoidAsync("removeGraphics", linked.Token,
            oldGraphics.Select(g => g.Id), ViewId);
        AllowRender = true;
    }

    /// <summary>
    ///     Sets the background color of the view.
    /// </summary>
    /// <param name="backgroundColor">
    ///     The new background color.
    /// </param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task SetBackgroundColor(MapColor backgroundColor, CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        BackgroundColor = backgroundColor;

        if (CoreJsModule is null)
        {
            return;
        }

        using CancellationTokenSource linked = LinkCancellation(cancellationToken);
        await CoreJsModule.InvokeVoidAsync("setBackgroundColor", linked.Token, ViewId, backgroundColor);
    }

    /// <summary>
    ///     Retrieves the Popup Widget for the view.
    /// </summary>
    public Task<PopupWidget?> GetPopupWidget()
    {
        return Task.FromResult(_widgets.FirstOrDefault(w => w is PopupWidget) as PopupWidget);
    }

    /// <summary>
    ///     Returns the current cursor when hovering over the view.
    /// </summary>
    public async Task<string> GetCursor()
    {
        ThrowIfNotRenderRoot();

        if (CancellationTokenSource.Token.IsCancellationRequested)
        {
            CancellationTokenSource = new CancellationTokenSource();
        }

        return await CoreJsModule!.InvokeAsync<string>("getCursor",
            CancellationTokenSource.Token, ViewId);
    }

    /// <summary>
    ///     Sets the cursor for the view.
    /// </summary>
    public async Task SetCursor(string cursor)
    {
        ThrowIfNotRenderRoot();

        if (CancellationTokenSource.Token.IsCancellationRequested)
        {
            CancellationTokenSource = new CancellationTokenSource();
        }

        await CoreJsModule!.InvokeVoidAsync("setCursor",
            CancellationTokenSource.Token, cursor, ViewId);
    }



    /// <summary>
    ///     The <see cref="PopupWidget" /> declared by the consumer, exposed by views that define a generated
    ///     <c>Popup</c> property. Used by <see cref="RenderView" /> to prefer it over a default popup.
    /// </summary>
    protected virtual PopupWidget? DeclaredPopupWidget => null;

    /// <summary>
    ///     Whether the root renders the element for this control widget, in which case the widget supplies
    ///     configuration and suppresses its own element. A widget the root does not own keeps rendering its own
    ///     element, which covers a nested widget, a container-hosted widget, a scene-only control on a 2D root,
    ///     and any second declaration of the same control so a second widget is never silently dropped.
    /// </summary>
    internal bool OwnsWidgetElement(Widget widget)
    {
        if (!IsRenderRoot || !IsRootControlCandidate(widget)) return false;

        // Exactly one declaration drives the root's element. Any further declaration keeps its own.
        return widget switch
        {
            ZoomWidget => ShowZoomWidget && (Claimant<ZoomWidget>() is not { } zoom || ReferenceEquals(zoom, widget)),
            NavigationToggleWidget => ShowNavigationToggleWidget && RendersNavigationToggleControl
                && (Claimant<NavigationToggleWidget>() is not { } toggle || ReferenceEquals(toggle, widget)),
            _ => false
        };
    }

    /// <summary>
    ///     A widget only competes for a root control when it sits directly on this root and is not hosted in a
    ///     container. A container-hosted widget's element is moved into that container by JavaScript, so letting
    ///     the root own it would relocate a node the root's render tree still believes it owns.
    /// </summary>
    private bool IsRootControlCandidate(Widget widget) =>
        ReferenceEquals(widget.Parent, this) && widget.ContainerId is null;

    /// <summary>
    ///     The currently registered widget that drives this root control, or null when the default is showing.
    ///     Registration order decides, not hash order: <c>HashSet</c> reuses vacated slots, so a widget added
    ///     later could otherwise displace an established claimant and make it start rendering its own element.
    /// </summary>
    private Widget? Claimant<T>() where T : Widget =>
        _widgetOrder.OfType<T>().FirstOrDefault(IsRootControlCandidate);

    /// <summary>
    ///     Adds a widget to the view.
    /// </summary>
    public async Task AddWidget(Widget widget)
    {
        ThrowIfNotRenderRoot();

        if (_widgets.Add(widget))
        {
            _widgetOrder.Add(widget);
            widget.UpdateGeoBlazorReferences(CoreJsModule!, View, this, null);

            // A root-owned control is rendered by the root itself, so the root must re-render to retag the
            // element with this widget's identity once it registers. Runs before the early return below,
            // because our own widgets return there.
            if (OwnsWidgetElement(widget))
            {
                await InvokeAsync(StateHasChanged);
            }

            // ArcGIS web-component widgets must still be built in JS when added after the view rendered
            if (CoreJsModule is null || widget.GeoBlazorWidget || !MapRendered)
            {
                return;
            }

            _newWidgets.Add(widget);
            await InvokeAsync(StateHasChanged);
        }
    }

    /// <summary>
    ///     Removes a widget from the view.
    /// </summary>
    /// <param name="widget">
    ///     The widget to remove.
    /// </param>
    /// <param name="cancellationToken">
    ///     Cancels the JavaScript call, in addition to the view's own disposal token.
    /// </param>
    public async Task RemoveWidget(Widget widget, CancellationToken cancellationToken = default)
    {
        ThrowIfNotRenderRoot();

        if (CoreJsModule is null)
        {
            // Still drop the widget from the root's registry so the root stops rendering its element on the
            // next render; returning first would leave a disposed widget driving a live control.
            if (_widgets.Remove(widget))
            {
                _widgetOrder.Remove(widget);
                await InvokeAsync(StateHasChanged);
            }

            return;
        }

        if (_widgets.Contains(widget))
        {
            _widgets.Remove(widget);
            _widgetOrder.Remove(widget);
            widget.Parent = null;

            // The root owned this element, so it must re-render to fall back to the default control.
            await InvokeAsync(StateHasChanged);
        }

        await InvokeAsync(async () =>
        {
            try
            {
                using CancellationTokenSource linked = LinkCancellation(cancellationToken);
                await CoreJsModule.InvokeVoidAsync("removeWidget",
                    linked.Token, widget.Id, ViewId);
            }
            catch (JSDisconnectedException)
            {
                // ignore, dispose is called by Blazor too early
            }
        });
    }

    #endregion


    #region Lifecycle Methods

    /// <inheritdoc />
    protected override void OnInitialized()
    {
        base.OnInitialized();

        if (!IsRenderRoot) return;

        // Configuration only fills in parameters the consumer didn't set, so these run once.
        if (AllowDefaultEsriLogin is null)
        {
            bool? setting = Configuration.GetValue<bool?>("AllowDefaultEsriLogin");

            if (setting is not null)
            {
                AllowDefaultEsriLogin = setting.Value;
            }
        }

        if (PromptForArcGISKey is null)
        {
            bool? promptSetting = Configuration.GetValue<bool?>("PromptForArcGISKey");

            if (promptSetting is not null)
            {
                PromptForArcGISKey = promptSetting.Value;
            }
        }

        if (GraphicSerializationChunkSize is null)
        {
            int? chunkSetting = Configuration.GetValue<int?>("GraphicSerializationChunkSize");

            if (chunkSetting is not null)
            {
                GraphicSerializationChunkSize = chunkSetting.Value;
            }
        }

        if (ThemeMode is null)
        {
            string? theme = Configuration.GetValue<string?>("GeoBlazor:Theme");

            if (theme is not null)
            {
                ThemeMode = theme.ToLowerInvariant() switch
                {
                    "dark" => ArcGISTheme.Dark,
                    "light" => ArcGISTheme.Light,
                    _ => null
                };
            }
        }
    }

    /// <inheritdoc />
    protected override async Task OnParametersSetAsync()
    {
        await base.OnParametersSetAsync();

        if (!IsRenderRoot) return;

        AuthenticationManager.ExcludeApiKey = ExcludeApiKeyFromAuthentication;

        if (MapRendered && ThemeMode is not null && ThemeMode != _lastTheme)
        {
            // theme has changed, so we need to update it
            await SetTheme();
        }

        await UpdateView();
    }

    /// <inheritdoc />
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await base.OnAfterRenderAsync(firstRender);

        if (!IsRenderRoot) return;

        if (!LoadOnRender && !_renderCalled)
        {
            NeedsRender = false;
        }

        if (firstRender)
        {
            try
            {
                await AppValidator.ValidateLicense();
            }
            catch (Exception ex)
            {
                ErrorMessage = ex.Message;
                await InvokeAsync(StateHasChanged);

                throw;
            }

            // the first render never has all the child components registered
            Rendering = false;

            AuthenticationInitialized = await AuthenticationManager.Initialize();

            if (!string.IsNullOrEmpty(AppId) && (PromptForOAuthLogin == true))
            {
                await AuthenticationManager.Login();
            }

            // we load CSS programmatically to avoid issues with devs adding or forgetting to add the links
            // so we can check and ensure at runtime, especially since we are changing the behavior in version 4.2.0
            if (HasCustomAssetPath())
            {
                // set custom assets path
                await CoreJsModule!.InvokeVoidAsync("setAssetsPath", CancellationTokenSource.Token,
                    _customAssetsPath);

                // import calcite css from custom path
                await CoreJsModule!.InvokeVoidAsync("addHeadLink", CancellationTokenSource.Token,
                    $"{_customAssetsPath}/main.css");

                // import map component css from custom path
                await CoreJsModule!.InvokeVoidAsync("addHeadLink", CancellationTokenSource.Token,
                    $"{_customAssetsPath}/map-components/main.css");
            }
            else // default CDN CSS Paths
            {
                // import calcite css
                await CoreJsModule!.InvokeVoidAsync("addHeadLink", CancellationTokenSource.Token,
                    ArcGISCDNUrls.CalciteStylesheet);

                // import map component css
                await CoreJsModule!.InvokeVoidAsync("addHeadLink", CancellationTokenSource.Token,
                    ArcGISCDNUrls.MapComponentsStylesheet);
            }

            _firstRenderComplete = true;
            await InvokeAsync(StateHasChanged);

            return;
        }

        if (!_firstRenderComplete)
        {
            return;
        }

        if (NeedsRender)
        {
            await RenderView();
        }

        if (MapRendered)
        {
            // layers added in code can have race conditions that require another render before adding to the map,
            // so we store them in AddLayer and then add them here after the main render
            if (_newLayers.Any())
            {
                (Layer Layer, bool IsBasemapLayer, bool IsBasemapReferenceLayer)[] newLayers = [.. _newLayers];
                _newLayers.Clear();

                foreach ((Layer newLayer, bool isBasemapLayer, bool isBasemapReferenceLayer) in newLayers)
                {
                    await CoreJsModule!.InvokeVoidAsync("addLayer", CancellationTokenSource.Token,
                        (object)newLayer, Map?.Id, ViewId, isBasemapLayer, isBasemapReferenceLayer);
                }
            }

            if (_newWidgets.Any())
            {
                if (CancellationTokenSource.Token.IsCancellationRequested)
                {
                    CancellationTokenSource = new CancellationTokenSource();
                }

                Widget[] newWidgets = [.. _newWidgets];
                _newWidgets.Clear();

                foreach (Widget newWidget in newWidgets)
                {
                    await CoreJsModule!.InvokeVoidAsync("addWidget",
                        CancellationTokenSource.Token, newWidget, ViewId, ThemeMode?.ToString().ToLowerInvariant());

                    if (newWidget is PopupWidget && Map?.Layers is not null)
                    {
                        // we have to update the layers to make sure the popupTemplates aren't unset by this action
                        foreach (Layer layer in Map!.Layers.Where(l => l is FeatureLayer { PopupTemplate: not null }))
                        {
                            // ReSharper disable once RedundantCast
                            await layer.UpdateLayer();
                        }
                    }
                }
            }
        }
    }

    /// <inheritdoc />
    protected override async Task RenderView(bool forceRender = false)
    {
        if (!IsRenderRoot)
        {
            await base.RenderView(forceRender);

            return;
        }

        if (!NeedsRender && !forceRender)
        {
            return;
        }

        if (Map is null)
        {
            TryAdoptImplicitDocument();
        }

        if (!AuthenticationInitialized || Rendering || Map is null || CoreJsModule is null) return;

        Rendering = true;
        await CancellationTokenSource.CancelAsync();
        CancellationTokenSource = new CancellationTokenSource();
#pragma warning disable BL0005
        Map.Layers = Map.Layers?.Except(Map.Layers.Where(l => l.Imported)).ToList();

        if (Map.Basemap is not null)
        {
            Map.Basemap!.BaseLayers = Map.Basemap.BaseLayers?.Where(l => !l.Imported).ToList();
            Map.Basemap!.ReferenceLayers = Map.Basemap!.ReferenceLayers?.Where(l => !l.Imported).ToList();
#pragma warning restore BL0005
        }

        if (!_widgets.Any(w => w is PopupWidget))
        {
            // a consumer-declared PopupWidget is captured by the generated child registration into the
            // MapView/SceneView `Popup` property and never reaches `AddWidget`, so pull it into Widgets
            // here; only build a default popup when the consumer declared none.
            if (DeclaredPopupWidget is { } declaredPopupWidget)
            {
                declaredPopupWidget.UpdateGeoBlazorReferences(CoreJsModule!, ViewReference, this, null);
                _widgets.Add(declaredPopupWidget);
            }
            else
            {
                _widgets.Add(new PopupWidget { Parent = this, View = ViewReference, CoreJsModule = CoreJsModule });
            }
        }

        ValidateRequiredChildren();

        await InvokeAsync(async () =>
        {
            Debug.WriteLine("Rendering View");

            if (Map is null)
            {
                throw new MissingMapException();
            }

            NeedsRender = false;

            await SetTheme();

            // Leaving the page while the map loads disposes this view, and often its Map child first, while SetTheme
            // is in flight. A view whose disposal has started, or a Map that is gone, means the page moved on. Building
            // from here dereferenced the missing Map
            // in EnsureBasemap or called JavaScript with references disposal had released, and the exception that
            // escaped OnAfterRenderAsync ended the Blazor Server circuit.
            if (IsDisposalUnderway || Map is null)
            {
                Rendering = false;
                NeedsRender = !IsDisposed;

                return;
            }

            EnsureBasemap();

            await BuildView();

            Rendering = false;
            MapRendered = true;
        });
    }

    /// <summary>
    ///     Calls the ArcGIS Maps SDK for JavaScript to build the map view.
    /// </summary>
    protected async Task BuildView()
    {
        CancellationTokenSource viewSource = CancellationTokenSource;
        using CancellationTokenSource buildSource = CancellationTokenSource.CreateLinkedTokenSource(viewSource.Token);
        long buildId = Interlocked.Increment(ref _nextBuildId);
        _currentBuildId = buildId;

        try
        {
            // One push per map build, before any listener exists: an event starts in JavaScript and cannot be
            // handed a per-call threshold, so the mode's size rule has to be here before the first listener
            // registers. Zero outside Server keeps the stream those hosts already used.
            await CoreJsModule!.InvokeVoidAsync("setEventTextThreshold", buildSource.Token,
                JsSyncManager.EventTextThreshold);

            // Disposal releases the abort manager and the JavaScript references this build would hand over, so a build
            // the page has left stops before its next call rather than failing on a released reference.
            if (IsDisposalUnderway)
            {
                return;
            }

            IJSObjectReference abortSignal = await AbortManager!.CreateAbortSignal(buildSource.Token);

            if (IsDisposalUnderway)
            {
                return;
            }

            // timeout for the view to be created; OnJsViewInitialized stops it once the view exists. The linked
            // source keeps the timer's cancellation separate from the view's own token, so a timeout stays a real
            // build failure while disposal or a re-render still cancels the build.
            _buildTimeoutSource = buildSource;
            buildSource.CancelAfter(MapRenderTimeoutInMilliseconds);

            string mapType = Map is WebMap ? "webmap" : Map is WebScene ? "webscene" : Map is Scene ? "scene" : "map";

            JsComponentReference = await CoreJsModule!.InvokeAsync<IJSObjectReference>("buildView",
                buildSource.Token, abortSignal, this, ViewId, mapType, buildId);
            await AbortManager.DisposeAbortController(buildSource.Token);
        }
        catch (Exception ex)
        {
#if DEBUG
            ErrorMessage = ex.Message.Replace("\n", "<br>");
#endif
            if (IsExpectedBuildCancellation(ex, viewSource.Token))
            {
                Debug.WriteLine($"Map view build canceled: {ex.Message}");
            }
            else
            {
                await Console.Error.WriteLineAsync($"Error building map view: {ex.Message}{Environment.NewLine}{ex.StackTrace}");
            }

            bool handled = false;

            if (OnJavascriptErrorHandler is not null)
            {
                await OnJavascriptErrorHandler(
                    new JavascriptException(new JavascriptError(ex.Message, nameof(BuildView), ex.StackTrace)));
                handled = true;
            }

            if (OnExceptionHandler is not null)
            {
                handled = await OnExceptionHandler(ex);
            }

            if (!handled)
            {
                throw;
            }
        }
        finally
        {
            // A build that ended before the view reported in, by an error, still has its timer armed. Stop it, so the
            // abandoned source cannot later cancel work that captured its token while the build ran.
            buildSource.CancelAfter(System.Threading.Timeout.Infinite);

            if (ReferenceEquals(_buildTimeoutSource, buildSource))
            {
                _buildTimeoutSource = null;
            }

            if (_currentBuildId == buildId)
            {
                _currentBuildId = 0;
            }

            // Reset the token so subsequent calls don't use the timed-out token
            CancellationTokenSource = new CancellationTokenSource();
        }
    }

    /// <summary>
    ///     True when a build ended because the view or page was going away instead of because the build failed.
    ///     Disposal, a canceled view token, a token-less abandoned interop call, and a disconnected circuit are all
    ///     expected stops. A cancellation carrying the build's linked timeout token while the view token is still
    ///     live is the render timeout, which stays an error.
    /// </summary>
    private bool IsExpectedBuildCancellation(Exception exception, CancellationToken viewToken)
    {
        if (exception is JSDisconnectedException) return true;
        if (exception is not OperationCanceledException canceled) return false;
        if (IsDisposalUnderway || viewToken.IsCancellationRequested) return true;

        return !canceled.CancellationToken.CanBeCanceled;
    }

    [CodeGenerationIgnore]
    private async Task SetTheme()
    {
        string? theme = await CoreJsModule!.InvokeAsync<string?>("setTheme",
            ThemeMode?.ToString().ToLowerInvariant(), ViewId);

        ArcGISTheme? newTheme = theme switch
        {
            "dark" => ArcGISTheme.Dark,

            // if we hit this path repeatedly, like with multiple views, 
            // the JS method returns null so we don't add the same theme multiple times
            null => null,

            // default to light theme
            _ => ArcGISTheme.Light
        };

        if (newTheme is not null && ThemeMode != newTheme)
        {
            // set these both so they don't cause a render loop
            ThemeMode = newTheme;
        }

        _lastTheme = newTheme;
    }

    private void EnsureBasemap()
    {
        // A WebMap/WebScene brings its own basemap; a placeholder here would override it.
        if (Map is WebScene or WebDocument2D)
        {
            return;
        }

        if (Map!.Basemap?.PortalItem is null
            && Map.Basemap?.Style is null
#pragma warning disable CS0618 // Type or member is obsolete
            && Map.ArcGISDefaultBasemap is null
#pragma warning restore CS0618 // Type or member is obsolete
            && !(Map.Basemap?.BaseLayers?.Count > 0)
            // A null Layers collection means "no layers", which should still get the default basemap.
            && (Map.Layers?.All(l =>

                // these are "image/tile" layers that would fill the map like a basemap, even if not placed in the basemap
                l is not (ITileLayer or ImageryLayer or WMSLayer or WMTSLayer)) ?? true))
        {
#pragma warning disable BL0005
            // add a default OSM basemap if there are no ArcGIS rendered layers so the map can render
            Map.Basemap ??= new Basemap();

            OpenStreetMapLayer placeholder = new();
            if (Map.Basemap.BaseLayers is null)
            {
                Map.Basemap.BaseLayers = [placeholder];
            }
            else
            {
                Map.Basemap.BaseLayers = [.. Map.Basemap.BaseLayers!, placeholder];
            }
#pragma warning restore BL0005

            // These placeholders never pass through Razor child registration, so wire the interop
            // modules/parent/view by hand. This recurses into BaseLayers, so it also covers the placeholder.
            Map.Basemap.UpdateGeoBlazorReferences(CoreJsModule!, ViewReference, Map);
        }
    }

    #endregion


    #region Internal Methods

    /// <summary>
    ///     Updates properties directly on the view.
    /// </summary>
    protected async Task UpdateView()
    {
        // `ExtentChangedInJs` is deliberately absent here. It used to stop every markup change once the user moved the
        // view, which left the page unable to move that view again for the life of its element. A declared value is a
        // request only when it differs from the previous render, which JavaScript decides, so an unchanged declaration
        // cannot undo a pan or a `GoTo` and a changed one always applies.
        if (!MapRendered || ExtentSetByCode || PointerDown)
        {
            return;
        }

        if (!ShouldUpdate)
        {
            // A parameter change that arrives while an update is in flight is remembered and applied when that
            // round trip finishes. Dropping it left the view at the previous value for good, which is the same
            // "only the first change applies" symptom as the extent latch.
            _updateViewPending = true;

            return;
        }

        do
        {
            _updateViewPending = false;
            await UpdateViewCore();
        } while (_updateViewPending && MapRendered && !ExtentSetByCode && !PointerDown);
    }

    /// <summary>
    ///     Applies the current view parameters in one round trip to JavaScript.
    /// </summary>
    private async Task UpdateViewCore()
    {
        ShouldUpdate = false;

        try
        {
            if (CancellationTokenSource.Token.IsCancellationRequested)
            {
                CancellationTokenSource = new CancellationTokenSource();
            }

            // Only what the page declared travels as a declaration. An extent report copies the live center, zoom,
            // rotation, tilt, and elevation onto these properties, so a value the page never declared would otherwise
            // be re-sent as a new declaration on the next render, and a report that arrived mid-gesture would pull the
            // view back to where the previous report left it.
            Dictionary<string, object?> arguments = new()
            {
                ["id"] = ViewId,
                ["latitude"] = DeclaresCenter ? Latitude : null,
                ["longitude"] = DeclaresCenter ? Longitude : null,
                ["zoom"] = IsExplicitlySet(nameof(Zoom)) ? Zoom : null
            };
            ApplyExtraBuildArgs(arguments);

            ViewExtentUpdate? change = await CoreJsModule!.InvokeAsync<ViewExtentUpdate?>("updateView",
                CancellationTokenSource.Token, arguments);

            if (change is not null)
            {
                Extent = change.Extent;
            }
        }
        catch (Exception ex)
        {
            Debug.WriteLine($"Error updating view: {ex.Message}");
        }
        finally
        {
            ShouldUpdate = true;
        }
    }

    /// <summary>
    ///     Adds the dimension-specific entries to the view-state arguments sent to JavaScript by
    ///     <see cref="UpdateView" />: a 2D view adds its rotation, a 3D view adds its tilt and elevation. The keys
    ///     are the camelCase names <c>updateView</c> reads.
    /// </summary>
    protected virtual void ApplyExtraBuildArgs(IDictionary<string, object?> arguments)
    {
    }

    /// <summary>
    ///     Whether authentication leaves the API key out of requests. <see cref="View" /> maps its
    ///     <c>ExcludeApiKey</c> parameter onto this, a name <see cref="WebMap" /> already uses for a different type.
    /// </summary>
    protected virtual bool ExcludeApiKeyFromAuthentication => false;

    /// <summary>
    ///     The component that holds the element's <see cref="ViewId" /> and JavaScript reference. It is this component
    ///     when it renders the map, and the enclosing root when this is a <see cref="Map" /> nested in a view, so
    ///     runtime setters on a nested <see cref="Map" /> reach the view that can act on them. Before a map initializes,
    ///     the view it was given directly through <see cref="MapComponent.View" /> stands in.
    /// </summary>
    protected MapRenderRoot ActiveRoot => IsRenderRoot ? this : AncestorRoot ?? View!;

    /// <summary>
    ///     Copies the center of a JavaScript-independent parameter set onto <see cref="Latitude" /> and
    ///     <see cref="Longitude" />, so a <see cref="Center" /> point and a latitude/longitude pair stay consistent.
    /// </summary>
    /// <remarks>
    ///     A <see cref="ParameterView" /> can only be read before the first await, so callers capture the values up
    ///     front and pass them in once <c>base.SetParametersAsync</c> has run.
    /// </remarks>
    private protected void ReconcileCenterParameters(bool hasCenter, Point? center, bool hasLatitude,
        double? latitude, bool hasLongitude, double? longitude)
    {
        if (hasCenter)
        {
            Latitude = center?.Latitude;
            Longitude = center?.Longitude;
        }
        else if (hasLatitude && hasLongitude)
        {
            // A page can bind Latitude and Longitude to values it has not resolved yet, so a null coordinate
            // means "no center" rather than a Point, whose constructor rejects missing coordinates.
            Center = longitude is null || latitude is null
                ? null
                : new Point(longitude: longitude, latitude: latitude);
        }
    }

    // The runtime setters below hold the JavaScript half of SetZoom, SetScale, SetExtent, SetCenter, and
    // SetRotation, shared by MapView and Map. Each returns false when the view has not rendered, so the caller
    // can record the value for the build. They run on the root that owns the element, so ViewId is its own.

    internal async Task<bool> SetZoomInView(double? value, CancellationToken cancellationToken = default)
    {
        Zoom = value;
        ModifiedParameters[nameof(Zoom)] = value;

        if (CoreJsModule is null || !MapRendered)
        {
            return false;
        }

        ViewExtentUpdate change = await InvokeViewSetter("setZoom", Zoom, cancellationToken);
        Extent = change.Extent;
        Latitude = change.Center?.Latitude;
        Longitude = change.Center?.Longitude;

        if (change.Scale.HasValue)
        {
            Scale = change.Scale.Value;
        }

        ApplyViewState(change);
        ShouldUpdate = true;

        return true;
    }

    internal async Task<bool> SetScaleInView(double? value, CancellationToken cancellationToken = default)
    {
        Scale = value;
        ModifiedParameters[nameof(Scale)] = value;

        if (CoreJsModule is null || !MapRendered)
        {
            return false;
        }

        ViewExtentUpdate change = await InvokeViewSetter("setScale", Scale, cancellationToken);
        Extent = change.Extent;
        Latitude = change.Center?.Latitude;
        Longitude = change.Center?.Longitude;

        if (change.Zoom.HasValue)
        {
            Zoom = change.Zoom.Value;
        }

        ApplyViewState(change);
        ShouldUpdate = true;

        return true;
    }

    internal async Task<bool> SetRotationInView(double? value, CancellationToken cancellationToken = default)
    {
        Rotation = value;
        ModifiedParameters[nameof(Rotation)] = value;

        if (CoreJsModule is null || !MapRendered)
        {
            return false;
        }

        ViewExtentUpdate change = await InvokeViewSetter("setRotation", Rotation, cancellationToken);
        Extent = change.Extent;
        Latitude = change.Center?.Latitude;
        Longitude = change.Center?.Longitude;

        if (change.Zoom.HasValue)
        {
            Zoom = change.Zoom.Value;
        }

        if (change.Scale.HasValue)
        {
            Scale = change.Scale.Value;
        }

        ShouldUpdate = true;

        return true;
    }

    internal async Task<bool> SetCenterInView(Point value, CancellationToken cancellationToken = default)
    {
        Center = value;
        ModifiedParameters[nameof(Center)] = value;

        if ((Equals(value.Latitude, Latitude) && Equals(value.Longitude, Longitude))
            || CoreJsModule is null || !MapRendered)
        {
            return false;
        }

        Latitude = value.Latitude;
        Longitude = value.Longitude;
        ViewExtentUpdate change = await InvokeViewSetter("setCenter", (object)value, cancellationToken);
        Extent = change.Extent;

        if (change.Zoom.HasValue)
        {
            Zoom = change.Zoom.Value;
        }

        if (change.Scale.HasValue)
        {
            Scale = change.Scale.Value;
        }

        ApplyViewState(change);
        ShouldUpdate = true;

        return true;
    }

    internal async Task<bool> SetExtentInView(Extent value, CancellationToken cancellationToken = default)
    {
        ModifiedParameters[nameof(Extent)] = value;

        // don't allow the user to update the extent in code after manipulating the map
        if (ExtentChangedInJs)
        {
            return true;
        }

        if (value.Equals(Extent) || CoreJsModule is null || !MapRendered)
        {
            Extent = value;

            return false;
        }

        Extent = value;
        ViewExtentUpdate change = await InvokeViewSetter("setExtent", (object)Extent, cancellationToken);

        // ArcGIS can settle on an extent other than the one it was given, so the observed state comes from what it
        // returned rather than from the request.
        if (change.Extent is not null)
        {
            Extent = change.Extent;
        }

        Latitude = change.Center?.Latitude;
        Longitude = change.Center?.Longitude;

        if (change.Zoom.HasValue)
        {
            Zoom = change.Zoom.Value;
        }

        if (change.Scale.HasValue)
        {
            Scale = change.Scale.Value;
        }

        ApplyViewState(change);
        ShouldUpdate = true;

        return true;
    }

    // Stops view updates from echoing back, then calls a geoBlazor setter that takes the new value and the view id.
    private async Task<ViewExtentUpdate> InvokeViewSetter(string function, object? value,
        CancellationToken cancellationToken)
    {
        ShouldUpdate = false;
        ExtentSetByCode = true;

        using CancellationTokenSource linked = LinkCancellation(cancellationToken);
        return await CoreJsModule!.InvokeAsync<ViewExtentUpdate>(function,
            linked.Token, value, ViewId);
    }

    /// <summary>
    ///     Stops an engine method that is public on every <see cref="MapRenderRoot" /> from running on one that is
    ///     not a render root, such as a <see cref="Map" /> nested in a view. That component has no map of its own
    ///     to change, so the call would fail with a null reference or quietly record state that never renders.
    /// </summary>
    private void ThrowIfNotRenderRoot([System.Runtime.CompilerServices.CallerMemberName] string member = "")
    {
        if (!IsRenderRoot)
        {
            throw new InvalidOperationException(
                $"{MapComponentType.Name}.{member} is only available on a component that renders the map. " +
                "Call it on the enclosing view instead.");
        }
    }

    /// <summary>
    ///     Whether this component renders the top-level element and runs the render engine. Everything else
    ///     behaves as a plain <see cref="MapComponent" />, which is how a <see cref="Map" /> nested inside a
    ///     <see cref="MapView" /> keeps rendering exactly as before.
    /// </summary>
    protected virtual bool IsRenderRoot => false;

    /// <summary>
    ///     Whether this component renders the map, which lets serialization tell a top-level <see cref="Map" /> from
    ///     one nested in a view.
    /// </summary>
    internal bool RendersMap => IsRenderRoot;

    /// <summary>
    ///     The legacy <see cref="Views.View" /> this root hands to its children's <see cref="MapComponent.View" />
    ///     back-reference, which is typed to <see cref="Views.View" />. A root that is not a view supplies none.
    /// </summary>
    protected virtual View? ViewReference => null;

    /// <summary>
    ///     The Id under which JavaScript registers the element and view, and the key every view-level interop call
    ///     uses. It is the component's own <see cref="MapComponent.Id" /> on the <see cref="View" /> tree. A
    ///     component that is not a render root, such as a <see cref="Map" /> nested in a view, reports the id of the
    ///     view it sits in, as <see cref="MapComponent.ViewId" /> does. A top-level <see cref="Map" /> must override
    ///     this, so one Guid never keys both the map object and the view.
    /// </summary>
    [JsonIgnore]
    public new virtual Guid ViewId => IsRenderRoot ? Id : base.ViewId ?? Id;

    /// <summary>
    ///     The light or dark mode of the view, for roots that expose one. The engine reads and writes it while
    ///     rendering; a root without a mode keeps this default, which holds nothing.
    /// </summary>
    protected virtual ArcGISTheme? ThemeMode
    {
        get => null;
        set { }
    }

    /// <summary>
    ///     The consumer-declared <see cref="Graphic" />s, searched when JavaScript asks for a popup template or
    ///     action reference by Id. Roots that declare a <c>Graphics</c> property return it here.
    /// </summary>
    protected virtual IEnumerable<Graphic>? DeclaredGraphics => null;

    /// <summary>
    ///     The graphics this root draws that reached it from code rather than through a <c>Graphics</c> parameter:
    ///     the ones added with <see cref="AddGraphic" /> or <see cref="AddGraphics" />, and the ones declared as
    ///     child content, which register through <see cref="AddGraphic" /> too. A graphic handed to the root's own
    ///     <c>Graphics</c> parameter is serialized to JavaScript from that parameter and never enters this set, so a
    ///     component that displays the root's graphics reads <see cref="DeclaredGraphics" /> as well.
    /// </summary>
    internal IReadOnlyCollection<Graphic> RuntimeGraphics => _graphics;

    /// <summary>
    ///     Raised whenever <see cref="RuntimeGraphics" /> changes, so a component that displays those graphics, such
    ///     as the graphics legend, can re-render without waiting for its own parameters to change.
    /// </summary>
    internal event Action? RuntimeGraphicsChanged;

    /// <inheritdoc />
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        // A ParameterView can only be read before the first await. The names are kept apart from
        // ModifiedParameters, which MapComponent re-applies after every parameter set and would let markup
        // override a later runtime Set* call.
        foreach (Microsoft.AspNetCore.Components.ParameterValue parameter in parameters)
        {
            _boundParameters.Add(parameter.Name);
        }

        await base.SetParametersAsync(parameters);
    }

    /// <summary>
    ///     Whether the consumer gave this view-level property a value, in markup or through a runtime setter.
    /// </summary>
    internal bool IsExplicitlySet(string parameterName)
    {
        return _boundParameters.Contains(parameterName) || ModifiedParameters.ContainsKey(parameterName);
    }

    /// <summary>
    ///     Whether the page declared this view's center, as a <see cref="Center" /> point or as a
    ///     <see cref="Latitude" /> and <see cref="Longitude" /> pair. Those three describe one value, so they move
    ///     together.
    /// </summary>
    internal bool DeclaresCenter => IsExplicitlySet(nameof(Center)) || IsExplicitlySet(nameof(Latitude))
        || IsExplicitlySet(nameof(Longitude));

    /// <summary>
    ///     Adopts each view-level property that a nested <see cref="Map" /> set and this host did not. The host
    ///     renders the element, so its own values win and the child's are only a fallback.
    /// </summary>
    /// <remarks>
    ///     A <see cref="Center" />, <see cref="Latitude" />, and <see cref="Longitude" /> describe one value, so they
    ///     move together.
    /// </remarks>
    internal void MergeViewPropsFrom(Map child)
    {
        bool Fallback(string name) => !IsExplicitlySet(name) && child.IsExplicitlySet(name);

#pragma warning disable BL0005
        if (Fallback(nameof(Zoom))) Zoom = child.Zoom;
        if (Fallback(nameof(Scale))) Scale = child.Scale;
        if (Fallback(nameof(Rotation))) Rotation = child.Rotation;
        if (Fallback(nameof(Extent))) Extent = child.Extent;
        if (Fallback(nameof(SpatialReference))) SpatialReference = child.SpatialReference;
        if (Fallback(nameof(TimeExtent))) TimeExtent = child.TimeExtent;
        if (Fallback(nameof(Highlights))) Highlights = child.Highlights;
        if (Fallback(nameof(PopupEnabled))) PopupEnabled = child.PopupEnabled;
        if (Fallback(nameof(BackgroundColor))) BackgroundColor = child.BackgroundColor;

        bool hostHasCenter = IsExplicitlySet(nameof(Center)) || IsExplicitlySet(nameof(Latitude))
            || IsExplicitlySet(nameof(Longitude));
        bool childHasCenter = child.IsExplicitlySet(nameof(Center));
        bool childHasCoordinates = child.IsExplicitlySet(nameof(Latitude))
            && child.IsExplicitlySet(nameof(Longitude));

        if (!hostHasCenter && (childHasCenter || childHasCoordinates))
        {
            if (childHasCenter)
            {
                Center = child.Center;
                Latitude = child.Center?.Latitude;
                Longitude = child.Center?.Longitude;
            }
            else
            {
                Latitude = child.Latitude;
                Longitude = child.Longitude;
                Center = new Point(longitude: child.Longitude, latitude: child.Latitude);
            }
        }
#pragma warning restore BL0005

        MergeTypeSpecificViewProps(child);
    }

    /// <summary>
    ///     Adopts the view-level properties whose type differs between a 2D and a 3D root, such as
    ///     <c>Constraints</c> and <c>Popup</c>, from a nested document, with the same host-wins rule as
    ///     <see cref="MergeViewPropsFrom" />. <c>Theme</c> is left out on purpose: a <see cref="Map" /> holds a
    ///     component and a view holds an enum, so they are not the same value.
    /// </summary>
    protected virtual void MergeTypeSpecificViewProps(Map child)
    {
    }

    /// <summary>
    ///     The document a legacy view builds for itself when markup set element members on it but declared no
    ///     child <see cref="Map" />. A root with no legacy document returns null.
    /// </summary>
    protected virtual Map? CreateImplicitDocument() => null;

    /// <summary>
    ///     Builds an implicit document from the obsolete element members set on this view, so that
    ///     <c>&lt;MapView Basemap="..." /&gt;</c> with no child still reaches the element. A view with none of them
    ///     set keeps failing for the missing <see cref="Map" />.
    /// </summary>
    private void TryAdoptImplicitDocument()
    {
        if (CreateImplicitDocument() is not { } document
            || !CopyLegacyDocumentValues(document, copyExplicitNull: false)) return;

        // Blazor injects services into a component it creates, which this document is not.
        document.Configuration = Configuration;
        document.AuthenticationManager = AuthenticationManager;
        document.AppValidator = AppValidator;
        document.Parent = this;
        document.UpdateGeoBlazorReferences(CoreJsModule!, ViewReference, this, null);
        _implicitDocument = document;
        Map = document;
    }

    // Each obsolete forwarder holds its value locally until a document exists, so it is read through the property
    // rather than a field, and the generated forwarder set can change without this method changing with it.
    private bool CopyLegacyDocumentValues(Map document, bool copyExplicitNull = true)
    {
        bool copied = false;

        foreach (PropertyInfo forwarder in GetType().GetProperties(BindingFlags.Public | BindingFlags.Instance))
        {
            // An error-severity [Obsolete] marks a member V5 removed, not renamed: there is no value to copy to the
            // document, and a removed member is not promised to be readable. It is skipped before the read for that
            // reason. The generator emits such a member with a body that holds nothing, so this guard is the second
            // line of defense, and it keeps the copy working against a stub that chooses to throw.
            if (forwarder.GetCustomAttribute<ObsoleteAttribute>() is not { IsError: false }
                || forwarder.GetCustomAttribute<ParameterAttribute>() is null)
            {
                continue;
            }

            object? value = forwarder.GetValue(this);

            if (value is null)
            {
                if (!copyExplicitNull || !IsExplicitlySet(forwarder.Name))
                {
                    continue;
                }
            }
            else if (!IsSet(forwarder, value))
            {
                continue;
            }

            if (document.GetType().GetProperty(forwarder.Name) is not { CanWrite: true } target)
            {
                continue;
            }

            if (value is not null && !target.PropertyType.IsInstanceOfType(value))
            {
                continue;
            }

            target.SetValue(document, value);
            copied = true;
        }

        return copied;
    }

    // A non-nullable struct always has a value, so only an EventCallback, which says whether a handler is attached,
    // can show that markup set it.
    private static bool IsSet(PropertyInfo forwarder, object value)
    {
        return !forwarder.PropertyType.IsValueType
            || Nullable.GetUnderlyingType(forwarder.PropertyType) is not null
            || value is EventCallback { HasDelegate: true };
    }

    private readonly HashSet<string> _boundParameters = [];
    private Map? _implicitDocument;

    /// <summary>
    ///     Set as the first step of disposal, before any await. <see cref="MapComponent.IsDisposed" /> is only set once
    ///     the render token's cancellation callbacks have run, so a render that resumes during disposal reads this.
    /// </summary>
    private protected bool DisposalStarted { get; set; }

    /// <summary>
    ///     Whether this view is being disposed or already has been, which is what leaving the page while the map loads
    ///     does to a render in flight.
    /// </summary>
    private bool IsDisposalUnderway => DisposalStarted || IsDisposed;

    /// <inheritdoc />
    public override async ValueTask DisposeAsync()
    {
        DisposalStarted = true;
        Map? implicitDocument = _implicitDocument;
        _implicitDocument = null;

        if (ReferenceEquals(Map, implicitDocument))
        {
            Map = null;
        }

        try
        {
            if (implicitDocument is not null)
            {
                await implicitDocument.DisposeAsync();
            }
        }
        finally
        {
            await base.DisposeAsync();
        }
    }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        if (!IsRenderRoot)
        {
            await base.RegisterChildComponent(child);

            return;
        }

        switch (child)
        {
            case Map m:
                if (!m.Equals(Map))
                {
                    Map? replacedImplicitDocument = _implicitDocument;

                    // The host's own values win over the child's, so they are copied onto the child before it is adopted.
                    if (Map is null || Map == _implicitDocument)
                    {
                        CopyLegacyDocumentValues(m);
                    }

                    MergeViewPropsFrom(m);
                    _implicitDocument = null;
                    Map = m;

                    if (replacedImplicitDocument is not null)
                    {
                        await replacedImplicitDocument.DisposeAsync();
                    }

                    await RenderView();
                }

                break;

            case Widget widget:
                await AddWidget(widget);

                break;
            case Graphic graphic:
                await AddGraphic(graphic);

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        if (!IsRenderRoot)
        {
            await base.UnregisterChildComponent(child);

            return;
        }

        switch (child)
        {
            case Map _:
                Map = null;

                break;

            case Widget widget:
                await RemoveWidget(widget);

                break;
            case Graphic graphic:
                await RemoveGraphic(graphic);

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override void ValidateRequiredChildren()
    {
        if (!IsRenderRoot)
        {
            base.ValidateRequiredChildren();

            return;
        }

        if (Map is null)
        {
            throw new MissingRequiredChildElementException(MapComponentType.Name, nameof(Map));
        }

        base.ValidateRequiredChildren();
        Map.ValidateRequiredChildren();

        if (DeclaredGraphics is not null)
        {
            foreach (Graphic graphic in DeclaredGraphics)
            {
                graphic.ValidateRequiredChildren();
            }
        }

        foreach (Widget widget in _widgets)
        {
            widget.ValidateRequiredChildren();
        }

    }

    /// <summary>
    ///     Tells <see cref="RuntimeGraphicsChanged" /> subscribers that the set of graphics this root draws from code
    ///     changed. A subscriber that is a component marshals its own re-render, so the callers stay synchronous.
    /// </summary>
    private void OnRuntimeGraphicsChanged()
    {
        RuntimeGraphicsChanged?.Invoke();
    }

    private bool HasCustomAssetPath()
    {
        if (_hasCustomAssetPath is null)
        {
            try
            {
                _customAssetsPath = Configuration.GetValue<string?>("ArcGISAssetsPath");

                _hasCustomAssetPath = _customAssetsPath is not null;
            }
            catch
            {
                _hasCustomAssetPath = false;
            }
        }

        return _hasCustomAssetPath.Value;
    }

    #endregion


    #region Internal Fields

    /// <summary>
    ///     A boolean flag to indicate that rendering is underway
    /// </summary>
    protected bool Rendering;

    /// <summary>
    ///     A boolean flag to indicate a "dirty" state that needs to be re-rendered
    /// </summary>
    protected bool NeedsRender = true;

    /// <summary>
    ///     A boolean flag to indicate that the map should update parameters (lat, lon, zoom, etc)
    /// </summary>
    protected bool ShouldUpdate = true;
    /// <summary>
    ///     A boolean flag to indicate that the map extent has been modified in code, and therefore should not be modifiable by markup until <see cref="Refresh" /> is called
    /// </summary>
    protected bool ExtentSetByCode;
    /// <summary>
    ///     Indicates that the pointer is currently down, to prevent updating the extent during this action.
    /// </summary>
    protected bool PointerDown;

    /// <summary>
    ///     Marks that the authentication has been initialized.
    /// </summary>
    protected bool AuthenticationInitialized;
    private bool _renderCalled;
    /// <summary>
    ///     Set when a parameter change arrives while another view update is in flight, so the change is applied
    ///     once that round trip finishes instead of being dropped.
    /// </summary>
    private bool _updateViewPending;
    private readonly HashSet<Graphic> _graphics = [];
    private readonly HashSet<Widget> _widgets = [];
    private readonly List<Widget> _widgetOrder = [];
    private readonly List<(Layer Layer, bool IsBasemapLayer, bool IsBasemapReferenceLayer)> _newLayers = [];
    private readonly HashSet<Widget> _newWidgets = [];
    private bool? _hasCustomAssetPath;
    private string? _customAssetsPath;
    private bool _waitingForRender;

    /// <summary>
    ///     The source whose timer times the build in progress, held only while <see cref="BuildView" /> runs so that
    ///     <see cref="OnJsViewInitialized" /> stops that build's clock and not one a later build armed.
    /// </summary>
    private CancellationTokenSource? _buildTimeoutSource;
    private long _nextBuildId;
    private long _currentBuildId;
    private bool _firstRenderComplete;
    private ArcGISTheme? _lastTheme;

    #endregion
}