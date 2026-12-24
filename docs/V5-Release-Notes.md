# GeoBlazor 5.0 Release Notes

GeoBlazor 5.0 moves to version 5.1 of the ArcGIS Maps SDK for JavaScript and ships as one package,
`dymaptic.GeoBlazor`, in place of the old Core and Pro pair. These notes cover what's new, the behavior that changed
late in the release cycle, and the breaking changes that need a code edit. If you're upgrading a 4.x app, start with
the [migration guide](V5-Migration-Guide.md), because it walks through the package, namespace, and registration edits
in the order you'll hit them.

## One Package

`dymaptic.GeoBlazor` replaces both `dymaptic.GeoBlazor.Core` and `dymaptic.GeoBlazor.Pro` with one package. The
namespaces drop their `Core` and `Pro` segments, and `AddGeoBlazor` registers every service that `AddGeoBlazorPro`
used to. The former Pro base classes `ProWidget`, `ProLayer`, and `ProLogicComponent` are gone, and the methods that
`*ProExtensions` classes used to bolt onto Core types are now ordinary instance methods. The breaking changes below
and the migration guide cover the API changes that come with the merge.

The package also adds global C# imports for every GeoBlazor namespace except `Enums` and `Model`, so most `using`
directives can simply be deleted. Those two stay out because their broad type sets collide with common framework names
such as `RenderMode`, `Style`, `FieldInfo`, and `Message`; files that use their types keep explicit directives for
them. Razor component tags still need `@using` lines in `_Imports.razor`. The migration guide has the details,
including how to turn the global imports off.

## Registration Key

A registration key is optional. Existing GeoBlazor Core and Pro keys still work, and V5 also accepts its own free
key. With no key, or with a key GeoBlazor does not recognize, the library prints one reminder to the console asking
you to register at <https://geoblazor.com/keys>. Every feature works either way.

## ArcGIS Maps SDK for JavaScript 5.1 and Calcite 5

GeoBlazor 5.0 pins `@arcgis/core`, `@arcgis/map-components`, and `@arcgis/common-components` to 5.1.17, and
`@esri/calcite-components` to 5.1.2. GeoBlazor 4.7 pinned `@arcgis/core` 4.33.14, `@arcgis/map-components` 4.33.24,
and Calcite 3.2.1.

The C# API is generated from the ArcGIS 5.1 type declarations, so type and member names follow what ArcGIS calls
them now. That's the source of most of the renames in the breaking changes below. Where ArcGIS 5.1 dropped a class or
property, GeoBlazor dropped its wrapper too, and the migration guide lists those types with the reason for each.

Two of the ArcGIS 5 changes show up in markup. The package no longer ships the Esri theme CSS, so any
`_content/.../assets/esri/themes/*/main.css` link should come out. And `ActionButton` takes a Calcite icon name in
`Icon` (such as `Icon="pencil"`) where it used to take an `esri-icon-*` class.

GeoBlazor registers the Calcite components lazily, so any `calcite-*` element works without a separate import. If
your app already loads its own Calcite components next to GeoBlazor's, keep that setup; the loader leaves a tag that
is already defined alone.

## Widgets as Web Components

Widgets now render the ArcGIS map components. A
`HomeWidget` renders an `<arcgis-home>` element, a `LegendWidget` renders `<arcgis-legend>`, and so on. 87 of the 90
widget `.razor` files in the library render an `arcgis-*` element. The three that don't are the `Widget` base
class, `GraphicsLegendWidget`, and `MeasurementWidget`.

The views work the same way. A 2D map renders `<arcgis-map>` and a 3D map renders `<arcgis-scene>`, with the
default zoom control (plus the navigation toggle in 3D) rendered as its own component. A widget you place in a view lands in
that view's position slot, so `Position` still decides which corner it goes in.

App stylesheet rules that target the old `.esri-*` classes do not reach the shadow DOM of `LegendWidget` or
`SearchWidget`. Restyle those widgets with Calcite CSS custom properties such as `--calcite-color-text-2` and
`--calcite-color-foreground-1`, or with their own custom properties; neither exposes `::part()` hooks. Check other
widget types in the browser after upgrading.

The components also dropped ArcGIS's `visibleElements` object. Sixteen V4.7 widgets took a `VisibleElements` child or
parameter, and V5 removes that property from all of them. All sixteen widgets remain in V5 and take `Show*` and
`Hide*` parameters instead, such as `ShowAddBookmarkButton` and `HideThumbnail` on `BookmarksWidget`. A leftover
`<BookmarksVisibleElements>` child still compiles and then throws `InvalidChildElementException` when the page
renders. The migration guide has
[the full mapping](V5-Migration-Guide.md#widget-visibleelements-became-show-and-hide-parameters).

## New Widgets

V5 adds these widgets, each with browser tests or a sample page.

- **3D analysis:** `AreaMeasurement3DWidget`, `DaylightWidget`, `DirectLineMeasurement3DWidget`,
  `ElevationProfileWidget`, `LineOfSightWidget`, and `SliceWidget`.
- **Smart mapping sliders:** `BinaryColorSizeSliderWidget`, `ClassedSizeSliderWidget`, `ColorSizeSliderWidget`,
  `ColorSliderWidget`, `HeatmapSliderWidget`, `HistogramWidget`, `OpacitySliderWidget`, `ScaleRangeSliderWidget`,
  and `SizeSliderWidget`.
- **Navigation and view controls:** `FullscreenWidget` and `NavigationToggleWidget`.
- **Routing:** `DirectionsWidget`.

## .NET 10

The library targets `net10.0`, so your app needs .NET 10 or later. GeoBlazor 4.7 targeted `net8.0`, so a .NET 8 or
.NET 9 app has to move up before it can take V5. The sample apps build and run on `net11.0` against it.

## Behavior Changes

These are the behavior changes an app upgrading from 4.x can notice. Only the `SketchWidget.TriggerUpdate` change
touches a method signature, and that method is new in V5.

### `GeoJSONLayer` Leaves a URL to ArcGIS

The V4 `ProGeoJSONLayer` downloaded and parsed its whole file in .NET whenever it had a `Url`, even though ArcGIS
loads that URL itself and nothing read the parsed copy. V5's merged `GeoJSONLayer` did the same. That extra download
and parse did not change what the map rendered. Now, when the layer has a `Url` and `ApplyStyles` isn't `true`:

- `Features` stays empty and `SourceJSON` isn't filled from the download.
- `ObjectIdField` is no longer forced to `__ObjectID`. ArcGIS infers the object id field itself.
- A source with style information no longer throws a `GeoJSONLayerException`.

If you need any of those in .NET, call `ParseJSON()`. It still downloads and parses the source, and it still throws
the style error when `ApplyStyles` is unset. An explicit `ParseJSON()` call parses even during prerendering; only the
automatic call skips that pass.

`SourceJSON` is now `[JsonIgnore]`, and the layer sends its text to JavaScript only when it has no `Url`, which is
the one case JavaScript reads it. A layer built from `SourceJSON` with no `Url`, or with `ApplyStyles="true"`, still
parses the way it did.

### GeoBlazor Modules Stay Out of the Import Map

`<ImportMap />` no longer lists GeoBlazor's JavaScript modules, and so no longer carries SRI hashes for them. A
Release publish used to put every one of them into the map, which added a large inline JSON block to every page before
anything else loaded. GeoBlazor 4.7 had the same defect: its import map listed GeoBlazor's own Core and Pro modules
too. GeoBlazor imports its own modules by relative path, so nothing resolved them through the map.

The content-hashed chunks (`gb_chunk_<HASH>.js` and `gb_<name>_<HASH>.js`) are now served
`Cache-Control: public, max-age=31536000, immutable`. The unhashed entry modules such as `geoBlazor.js` still
revalidate. If you reference these files directly:

- `@Assets["_content/dymaptic.GeoBlazor/js/..."]` now returns the plain URL rather than a fingerprinted one.
- A hashed chunk is cached for a year, so a changed bundle has to change the hash. esbuild already does that on every
  content change.

### `MapRenderTimeoutInMilliseconds` Times Only View Creation

The render timeout (60 seconds by default) used to cover the whole view build, including every layer add, so a heavy
scene on a slow WebAssembly client could time out after the map had actually drawn. The clock now stops as soon as
the view exists, before layers are added. A build that never creates the view still times out. If your app counted on
this timeout to cancel slow layer loading, it won't anymore.

### Query and Layer Operations

Query and layer operations do less work in JavaScript and in .NET.

A layer that has already loaded no longer sends itself to JavaScript and reads itself back on every call. `Load`
returns once the layer is loaded and its JavaScript object exists. After that, `Set*` and `Refresh` still push
changes, and `Get*` still reads the current value from JavaScript, but an ordinary layer call does not refresh the C#
copy of every property. Blazor Server also benefits from fewer SignalR round trips; in WebAssembly a large query
still runs on the UI thread.

The JavaScript object registries are indexed instead of scanned, so looking up the GeoBlazor id for an ArcGIS object,
or the ArcGIS object for a GeoBlazor id, no longer walks every registered object. Geometries, spatial references, and
graphics are held weakly in JavaScript, so the browser can release objects that nothing uses.
`Graphic.GetGeometry`, `GetSymbol`, and `GetAttribute` return the C# value when the JavaScript object is gone.
`GetPopupTemplate` returns null in that case for a graphic that came back from a query, because its template only
ever existed in JavaScript.

### Hit Test Filters and a Typed `TriggerUpdate`

`HitTestOptions` has new `Include` and `Exclude` properties that take layers, sublayers, and graphics directly, the
way ArcGIS's `include` and `exclude` do. They combine with the existing ID-list properties, such as
`IncludeByGeoBlazorId`.

`SketchWidget.TriggerUpdate`, which is new in V5, now takes `IReadOnlyCollection<Graphic>` and an optional `UpdateOptions` instead of two
`object` parameters. Code that passed a single graphic has to wrap it in a collection:

```csharp
await sketchWidget.TriggerUpdate([graphic], null);
```

Passing `null` lets the widget use its `DefaultUpdateOptions`; when those are unset, ArcGIS starts the update
interactively with its default tool (`transform` for polygon and polyline graphics). The operation stays active until
it is canceled or completed.

### Outbound Graphic Attribute Types

Graphic attributes sent to ArcGIS now keep their type. `Int16`, `Decimal`, `Byte`, unsigned values, and attributes
typed with ArcGIS field types used to arrive as text, a `DateTime` arrived as an ISO string, and a null arrived as
`""`. Numbers, epoch-millisecond dates, and nulls now arrive as themselves.

### `LegendLayerInfos` in Markup

The layer entries of `LegendWidget` and `LegendViewModel` share one type, `LegendLayerInfos`, and it's a child
component, so you can write it in markup:

```razor
<LegendWidget>
    <LegendLayerInfos LayerId="@layerId" Title="Parcels" />
</LegendWidget>
```

### A Layer's Object ID Field Is Read as an `ObjectId` Under Any Name

`AttributesDictionary` now reads a layer's object ID field as an `ObjectId` even when the field is not named `OBJECTID`,
using the `oid` field type carried by the JavaScript graphic. Previously only a field literally named `OBJECTID` was
converted, so a layer whose `objectIdField` had another name, such as `Join_ID`, exposed the value as a plain string or
number and its highlight and popup queries could not match the feature. Code that read such an attribute as a `string`
or `long` now reads an `ObjectId`; update casts or pattern matches on the old type. Read `StringVal` for a text
identifier and `NumericVal` for a numeric identifier; `NumericVal` still parses numeric-looking text such as
`"0012"`, so do not use it to decide whether the ID is numeric. `NumericVal` and the implicit `long` conversion now
accept a leading sign, so a negative ID such as `"-42"` returns `-42` instead of `null` or `0`. An `ObjectId` whose
text is the canonical form of its number serializes with the `oid` value type; a text identifier such as `"0012"` keeps
its text and serializes with `oid-text` in attributes and as a JSON string.

### View Markup Applies Only When Its Declared Value Changes

A `MapView` or `SceneView` now treats the center or latitude and longitude, zoom, rotation, and scene tilt and
elevation declared in markup as a request only when the declared value changes from the previous render. An unchanged
declaration is ignored, so a Blazor re-render after a `GoTo` no longer moves the view back to the markup's original
position. A declaration that changes still applies, including after the user has panned the map. In 4.7, once the user
moved a view, later markup changes were ignored until the page reloaded. `Refresh` rebuilds the view and applies the
declared values again.

### Graphic Attributes Keep Their CLR Types on Read-Back

Reading a graphic's attributes back from JavaScript, through a hit test or `GetAttribute`, now merges the reported
values into the existing dictionary. An unchanged value keeps the existing CLR object and type, so a `DateOnly` or
`TimeOnly` attribute is not replaced by a `DateTime`, and a `DateTime` is not replaced by epoch milliseconds after an
unrelated read. A value that changed in JavaScript takes the reported value and type, and keys JavaScript dropped are
removed from the dictionary.

### Read-Back Geometries No Longer Populate `IsSimple`

`Polygon`, `Polyline`, and `Multipoint` geometries read back from JavaScript no longer populate `Geometry.IsSimple`,
and `Polygon` no longer reads back `centroid`, which has no GeoBlazor property. `Geometry.IsSimple` is obsolete; call
the asynchronous `SimplifyOperator.IsSimple(geometry)` method on an injected `SimplifyOperator` instance to compute
simplicity.

### Fixes

- A `SceneView` applies the `Zoom` its markup names. A scene with `Latitude`, `Longitude`, and `Zoom` used to build
  its camera from the coordinates and ignore `Zoom`. `Scale` or `Zoom` now applies after the view is ready, and an
  explicit `Camera` still wins.
- `AddLayer` binds a widget that named the new layer by `LayerId` before the call returns, so the widget's `Layer` is
  set as soon as the awaited call completes.
- Reading a property back from JavaScript keeps the id JavaScript sent. The generated getters used to copy the
  previous value's id onto the result, so a property that pointed at a different object, such as a popup's selected
  feature, could make a following `Set...` call change the wrong object.
- The API keeps the V4.7 members that ArcGIS 5.1 still declares, including the `Enabled` and
  `ReliesOnOwnerAdminPrivileges` flags on the editing capability records, `ActiveLayerInfo.Children`,
  `RelationshipElement.Type`, and the eight parameters of `FieldValueFormatFunction`, so code that used them continues
  to compile.
- `protobufjs` is updated to 7.6.6 to clear two moderate advisories. GeoBlazor 4.7 also shipped 7.6.5.

## Breaking Changes

The entries below cover public API changes that need action when you upgrade from 4.x. The package, namespace, and
registration changes from combining the Core and Pro packages are in [`V5-Migration-Guide.md`](V5-Migration-Guide.md),
and so are the V4.7 symbols that moved or went away without an entry here.

### Removed and Renamed Types

#### The V4 Type Names No Longer Compile

V5 takes its type names from the ArcGIS 5 package files, and the 168 obsolete subclasses that used to keep a V4 name
compiling are gone with it. A type such as `PolyLine`, `TextPopupContent`, `CSVLayerElevationInfo` or
`NearestPointResult` now fails to compile. The complete list of old and new names is in the
[migration guide](V5-Migration-Guide.md#renamed-and-merged-v4-types).

Several of those names were per-owner copies of one shared shape, so the replacement is often a merge rather than a
rename: every `<Layer>ElevationInfo` becomes `Model.ElevationInfo`, and every `<Layer>Capabilities*` becomes one of
the shared `Layer*Capabilities` types.

#### `LegendViewModelLayerInfos` Is Replaced

`dymaptic.GeoBlazor.Core.Components.LegendViewModelLayerInfos` no longer exists, so code that names it does not
compile. Use `dymaptic.GeoBlazor.Components.LegendLayerInfos` instead, which carries the same layer and title settings
and adds the optional `SublayerIds`.

ArcGIS declares one `LayerInfo` interface for the layer entries of the `Legend` widget and of its view model, and
GeoBlazor had shipped a type per widget. `LegendLayerInfos` is the type that survives. Along with the removed type,
the property `LegendViewModel.LayerInfos` changes type from `IReadOnlyList<NetworkLayerInfo>?` to
`IReadOnlyList<LegendLayerInfos>?`, so code that stored the old property type no longer compiles.

#### `VisualVariableResult` Is Now `ColorVisualVariableResult`

`dymaptic.GeoBlazor.Pro.Results.VisualVariableResult` is removed. Use
`dymaptic.GeoBlazor.Results.ColorVisualVariableResult` in its place. It has the same members.

ArcGIS declares a `VisualVariableResult` in each of its color, opacity and size smart mapping modules. GeoBlazor now
names all three after their module: `ColorVisualVariableResult`, `OpacityVisualVariableResult` and
`SizeVisualVariableResult`. The opacity and size results kept their names. Only the color result changed, and it
moved from the Pro package to Core, so replace `using dymaptic.GeoBlazor.Pro.Results;` with
`using dymaptic.GeoBlazor.Results;` wherever you reference it.

#### `ColorRendererGenerator` Is Removed

`dymaptic.GeoBlazor.Pro.Components.Logic.ColorRendererGenerator` is removed, along with its JavaScript wrapper. It
wrapped the 4.x `esri/smartMapping/renderers/color` module. The 5.x code generator does not produce it, so the class
had stopped tracking the SDK and still returned the removed `VisualVariableResult`. This release has no replacement
for it.

### Component Changes

#### `Ground` Is a Component, Not a Model Record

`Ground` is now `dymaptic.GeoBlazor.Components.Ground`, a `MapComponent`. In 4.x it was a record in
`dymaptic.GeoBlazor.Core.Model`, and `Model/Ground.cs` no longer exists. Remove any
`using dymaptic.GeoBlazor.Core.Model;` that you kept only for `Ground`, and add
`using dymaptic.GeoBlazor.Components;` where it is missing.

The string shorthand still works through an implicit conversion, so `Ground="@("world-elevation")"` and
`Ground="@("world-topobathymetry")"` on `Map` compile unchanged. Anything beyond the two shorthand
values now goes through child markup. Elevation layers are children of `Ground` and no longer a constructor argument
of the record:

```razor
<Map>
    <Ground>
        <ElevationLayer Url="https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer" />
    </Ground>
</Map>
```

A `SceneView`
whose `Map` has no `Ground` still gets `world-elevation` by default.

#### `Scene` Is the New 3D Root, and `WebScene` Derives From It

`dymaptic.GeoBlazor.Components.Scene` is new. It is the 3D map document, and it can render on its own as the
top-level component of a page, the way `Map` does for 2D:

```razor
<Scene Class="map-view" Longitude="-118.805" Latitude="33.95" ZIndex="2000" Tilt="76"
       QualityProfile="SceneQualityProfile.High" Ground="@("world-elevation")">
    <Basemap>
        <BasemapStyle Name="BasemapStyleName.ArcgisImageryStandard" />
    </Basemap>
</Scene>
```

A top-level `Scene` renders one `<arcgis-scene>` element with the zoom and navigation-toggle controls that
`SceneView` shows. It carries the 3D view settings directly: `Camera` and its `Camera*` shorthand properties,
`Environment`, `QualityProfile`, `ViewingMode`, and `ClippingArea`. `Tilt` and `ZIndex` work as they do on
`SceneView`, so markup moves between the two styles unchanged. When both are present, `Camera` wins over
`Latitude`, `Longitude`, `Tilt`, and `ZIndex`.

`<SceneView><Scene>…</Scene></SceneView>` and `<SceneView><Map>…</Map></SceneView>` keep working, and they still
render one element. A view-level value on the `SceneView` wins over the same value on the nested `Scene`.

`WebScene` now derives from `Scene` instead of from `Map`. It is still a `Map`, so `is Map` checks are unaffected. A
top-level `<WebScene>` renders `<arcgis-scene>`.

### Changed Constructors

#### `LegendLayerInfos` Takes Its Arguments in a New Order

The 4.7 constructor `LegendLayerInfos(Guid? layerId, IReadOnlyList<long>? sublayerIds, string? title)` is gone. The
V5 constructor is `LegendLayerInfos(ILayer? layer = null, string? title = null, Guid? layerId = null,
IReadOnlyList<long>? sublayerIds = null)`, so it takes the layer itself first. Calls that used named arguments for
`layerId`, `sublayerIds`, and `title` keep compiling. Positional calls need their arguments reordered or named.

### Changed Property Types

#### `SceneView.Center`, `SceneView.Extent`, and `SceneView.Scale` Are Nullable

`SceneView.Center`, `SceneView.Extent`, and `SceneView.Scale` change from `Point`, `Extent`, and `double` to `Point?`,
`Extent?`, and `double?`. The three properties now come from the shared `MapRenderRoot` base class, which `MapView`
already used, so the 2D and 3D views declare them the same way.

Code that assigned the property to a non-nullable local, such as `double scale = sceneView.Scale;`, now needs a null
check or `sceneView.Scale ?? default`. Values you set in markup or in code behave as before. A `SceneView` that sets
none of the three no longer serializes `scale: 0`; it omits the value instead, and the 3D build never read it.

### Renamed Members

#### List Item Callbacks on `LayerListWidget` and `BasemapLayerListWidget`

The list-item customization members now use the names ArcGIS gives them. Update any code that sets or reads the old
names.

| Widget | 4.x member | 5.0 member |
|--------|------------|------------|
| `LayerListWidget` | `OnListItemCreatedHandler` | `OnListItemCreatedFunction` |
| `LayerListWidget` | `HasCustomHandler` | `HasListItemCreatedFunction` |
| `BasemapLayerListWidget` | `OnBaseListItemCreatedHandler` | `OnBaseListItemCreatedFunction` |
| `BasemapLayerListWidget` | `OnReferenceListItemCreatedHandler` | `OnReferenceListItemCreatedFunction` |
| `BasemapLayerListWidget` | `HasCustomBaseListHandler` | `HasBaseListItemCreatedFunction` |
| `BasemapLayerListWidget` | `HasCustomReferenceListHandler` | `HasReferenceListItemCreatedFunction` |
