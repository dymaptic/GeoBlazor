# Developer Documentation
This document is intended for developers and maintainers of the GeoBlazor source code. The guidelines are for new 
development and refactoring of existing code, but may not be adhered to by all existing code.

## TypeScript/ESBuild

The TypeScript files are compiled as part of the build process using a special `NoTargets` SDK project that fires off a
script, `ESBuild.cs`.
The script watches the `dymaptic.GeoBlazor/Scripts` folder for changes, and then runs the ESBuild
compiler on the TypeScript files. The output is placed in the `wwwroot/js` folder.

If you are making changes to the TypeScript files, you can run the ESBuild compiler manually by running
`dotnet build-tools/build-scripts/ESBuild.cs`. You do not necessarily need to restart the .NET application
for every change, unless you see an issue after refreshing the browser with the cache disabled.

### Generated Stylesheets

ArcGIS themes come from the CDN, and `geoBlazor.ts` explicitly loads `wwwroot/css/geoblazor.css`. ESBuild uses its
empty CSS loader for imported stylesheets instead of emitting an unused CSS file beside every JavaScript entry point
and split chunk. The project also excludes `wwwroot/js/**/*.css` from static web assets and the NuGet package so stale
output from an older build cannot ship.

### Release Source Maps

Debug builds write a `.map` file beside each generated `.js` file in `wwwroot/js`, so local debugging loads
the map without a network request. Release builds move the maps to `bin/Release/sourcemaps/js` and write only a
`sourceMappingURL` comment in each generated `.js` file. The comment points at
`https://geoblazor.com/sourcemaps/<version>/js/<file>.map`, using the version in `Directory.Build.props`; set the MSBuild
property `GeoBlazorSourceMapBaseUrl` to override that base URL. The Release build also zips the maps into
`bin/Release/dymaptic.GeoBlazor.<version>.sourcemaps.zip`. The zip stays out of the NuGet package. The release workflow
attaches it to the GitHub release, and GeoBlazor.com's deploy serves it under `/sourcemaps/<version>/`.

## **Build Errors!!!**
This is a known issue with the current setup of GeoBlazor. It is a conflict between the ESBuild compilation
and the MSBuild static file analysis (trying to read the JS that results from ESBuild). Unfortunately, it does
not matter _where_ in the build process we kick off the ESBuild compilation, it will routinely cause
a build error _when building any project that references Core with a project reference_. We have logged this
with Microsoft [here](https://github.com/dotnet/sdk/issues/49988).

## General Goals
- Support end user use of ArcGIS tools without having to write JavaScript
- Support components as both Razor markup elements and C# code object
- Support idiomatic C# coding patterns
- Maintain a close relationship between ArcGIS and GeoBlazor architecture to allow easier maintenance, updates, and documentation

## Understanding The GeoBlazor (and Blazor) Lifecycle
Blazor components are built around the concept of automatic binding and updating when C# properties and variables change.
Each time Blazor detects a change, it will re-render the component and all of its child-components, and then update the client html.
The Blazor component lifecycle method `OnAfterRender` and `OnAfterRenderAsync` can thus be triggered many times during a
component's lifetime, and are usually called _at least_ twice on startup. Similarly, the method `OnParametersSet` and
`OnParametersSetAsync` will be called every time Blazor detects a change in a component parameter (which also then triggers a render).

Unlike normal Blazor components, however, GeoBlazor components are not being rendered to HTML. Instead, they are being passed
as data to a JavaScript layer, where they are used to generate the relevant ArcGIS objects. As you can imagine, calling the
same JavaScript to render in ArcGIS repeatedly would be a bad idea. Therefore, GeoBlazor has checks in place to guarantee
that a map is only rendered once, and then on actual component changes. This creates a few limitations and new capabilities
that normal Blazor components do not have.

### GeoBlazor Component Limitations
- Synchronous property setters will not automatically cause a map to update. This is because all JavaScript calls (at
  least those that support all Blazor modes) are asynchronous, and there is no safe way to trigger an async method from
  a synchronous setter. Instead, the suggested pattern is to implement asynchronous `Set{PropertyName}()` methods that
  can call a custom JS function to update the value.
- Similarly, property getters do not automatically load the latest value from JavaScript. If the property is expected to
  be updated regularly and "read", you should implement an asynchronous `Get{PropertyName}()` method to load the value
  from JavaScript.
- Some Blazor parameters are only read once on the first render, and will not auto-bind to value changes like other components.
  Users will have to be guided to use the async `Set` methods to update properties after initial render. For example,
  we do try to support binding in the top-level `MapView` parameters such as `Latitude`, `Longitude`, and `Zoom`. However,
  once a user zooms or scrolls the map manually, we cannot support the binding anymore, because the map would always "snap"
  back to its original position, so the binding stops being read after manual map manipulation.
- GeoBlazor components must be nested in their proper parent components. Methods like `RegisterChildComponent` should be
  implemented for each child component, and `[RequiredParameter]` should be used to enforce a parameter that needs to be set
  by the user. This approach should provide clear error messages if the user places a component in the wrong place or forgets
  a parameter.

### GeoBlazor Component Capabilities
- Unlike other Blazor components. GeoBlazor MapComponents can be created in C# code as well as in markup. To avoid the
  `BL0005:Component parameter should not be set outside of its component` warning, we create two constructors for each
  component, one empty constructor for razor markup, and another one that sets all properties and uses
  `#pragma warning disable BL0005` to silence the warning.

## MapComponents
- A `MapComponent` is a Razor (aka Blazor) Component that can be declared in Razor markup. For example, `MapView`, 
  `Map`, `FeatureLayer`, and `Graphic` are all `MapComponent`s.
- `MapComponent`s are usually 1-1 with ArcGIS JavaScript classes.
- `MapComponent`s, with a few top-level exceptions (e.g., `MapView`, `Map`), can also be declared in C# code.
- There should always be two constructors, an empty one for razor, and one that sets all public properties that should be used
  when creating the component in C#.
- Properties should never be set in C# _after_ the component has been rendered to JavaScript.
  The following patterns should be followed and enforced as much as possible:
  - Define the property in razor markup, either as a `Parameter` or as a child component
  - Use the constructor to set all properties
  - Add an async `Set{PropertyName}` method, which calls to JavaScript to update the value (this is not needed for every property, just commonly updated ones)
- Properties with simple/primitive types (e.g. int, double, string, bool, enum) should be marked as `[Parameter]`s for Blazor. 
  This will also generate a warning if a user tries to set these properties by hand in code after the component is rendered.
- Properties with object types should *also* inherit from `MapComponent`, so they can be written as child tags in razor markup.
- MapComponent properties should have `{ get; private set; }` to force folks to use one of the patterns described above.
- If there are any `MapComponent` properties, `RegisterChildComponent`, `UnregisterChildComponent`, and 
  `ValidateRequiredChildred` should be implemented and handle all child `MapComponent` properties

### Render Roots
- `MapRenderRoot` (in `Components/MapRenderRoot.cs`) owns the render and build engine: the render loop, authentication,
  the layer, graphic, and widget bookkeeping, and the view-level properties (`Center`, `Latitude`, `Longitude`, `Zoom`,
  `Scale`, `Rotation`, `Extent`, `PopupEnabled`, `SpatialReference`, `Highlights`, `TimeExtent`, `BackgroundColor`).
  `View`, and therefore `MapView` and `SceneView`, derive from it, as do `Map` and `Scene`.
- Only a component whose `IsRenderRoot` is true runs the engine. `View` is one; a `Map` nested in a `MapView` is not, and
  behaves like any other `MapComponent`.
- Declare each view-level property once, on `MapRenderRoot`. Do not redeclare it on `Map`, `Scene`, `View`, `MapView`, or
  `SceneView`, because a generated member would shadow the inherited one.
- Dimension-specific behavior goes through the virtual hooks on `MapRenderRoot`: `ApplyExtraBuildArgs` (the view-state
  arguments for `updateView`), `ApplyViewState` (2D rotation against 3D tilt and elevation), `ViewReference` (the
  `View` handed to children), and `ViewId` (the id JavaScript registers the view under, which is `Id` on the view tree).
- `Map` is itself a render root. A `Map` that no other root encloses renders the `<arcgis-map>` element (`Map.razor`),
  sets `Map = this`, and registers the element and view under its own `ViewId`, which differs from `Id`, the id of the
  map object. A `Map` inside a `MapView` or `SceneView` renders no element; it only passes its children the `Parent`
  cascade, and its runtime setters (`SetZoom`, `SetScale`, `SetRotation`, `SetCenter`, `SetExtent`) act on the enclosing
  root through `ActiveRoot`.
- Each root renders a fixed `GeoBlazorRoot` cascade, which is how a `Map` finds the `AncestorRoot` that decides whether it
  renders anything. A new root component must render that cascade, or a `Map` inside it will render a second element.
- JavaScript receives a top-level `Map` as one object that is both the view and the map document: its own members are the
  document, `Map` serializes as null, and its widgets travel as `rootWidgets`. A legacy view sends `map` and `widgets`
  instead, and `buildArcGisMapView` reads whichever is present.
- A view-level parameter is a **request only when its value changed** since the previous render or build. Blazor
  re-renders a page after every event it handles, and markup such as `Center="@(new Point(2, 46))"` builds a new
  `Point` on each of those renders, so `MapRenderRoot.OnParametersSetAsync` sends the same `latitude`, `longitude`,
  `zoom`, and `rotation` again and again. `updateView` (in `Scripts/arcGisJsInterop.ts`) compares them with the values
  the view was last given — `Scripts/declaredViewParameters.ts` keeps that per-view memory — rather than with the live
  view. A comparison against the live view cannot tell "the markup still says France" from "move back to France", and
  it undid every `GoTo`: the view moved to the target, then the next render applied the unchanged markup values again
  and put it back. The map build seeds the memory once it has applied the declared values, so a `GoTo` that runs before
  the first render after a build is not undone either.
- **That comparison is the only test.** A declared value that changed is a deliberate request, so it applies even after
  the user panned the map or a `GoTo` moved it; an unchanged declaration never moves the view. Nothing latches a view
  against markup any more: V4 stopped applying markup once the user moved the map, and that latch left a page unable to
  set a new center, zoom, rotation, or tilt for the rest of the session. `MapRenderRoot.ExtentChangedInJs` survives, but
  it only stops a runtime `SetExtent` call from replacing a view the user moved, and `Refresh` clears it.
- The runtime setters (`SetCenter`, `SetZoom`, `SetScale`, `SetRotation`, `SetExtent`) are not affected by that memory:
  each one sets `ExtentSetByCode` through `InvokeViewSetter`, which stops `UpdateView` from applying markup at all until
  `Refresh` clears it.
- `MapView.Refresh` does not build a new view object. The `<arcgis-map>` element keeps one view for its lifetime, so the
  refreshed view is the same object and keeps the declared-value memory; what restores the page's declared state is the
  rebuild, which applies those values and seeds the memory with them.
- A declared `PopupWidget` (the popup a page puts on a view) is an `<arcgis-popup>` element, and `View.openPopup(...)`
  does not use it. `PopupView`, the view's own popup controller, builds a separate `Popup` from the view's `popup`
  property — an empty object until the first open — and resolves a selected feature's template there, from
  `getEffectivePopupTemplate(popup.defaultPopupTemplateEnabled)`. The `DefaultPopupTemplateEnabled` a page declares
  therefore reached the element only, so a popup opened from C# with a graphic that carries no template of its own
  resolved to no template and rendered blank, while a click on the same feature rendered its content. `MapView` and
  `SceneView` therefore read the declared element when a programmatic open happens (`Scripts/popupDefaults.ts`) and
  copy its switch onto the view's `popup`; `PopupView` copies that object into the `Popup` it creates. Reading at open
  time rather than at build time keeps the two in step without lifecycle hooks: a parameter change and a
  `SetDefaultPopupTemplateEnabled` call both write the element, and a removed widget leaves no element to read. V4
  wrapped the `Popup` widget itself, so the switch lived on the very popup a programmatic open used; this restores that
  behavior.

### Events Inside a Widget's Shadow Root
Some ArcGIS surfaces move a Blazor-rendered element into a web component's shadow root, the private DOM subtree
that a custom element renders. `LayerList` (the layer list widget) does that with each `ListItemPanel` (the panel
body that opens under a list item) content element: ArcGIS appends the element inside `arcgis-layer-list`'s
shadow root.

Blazor listens for `change` and `input` on the document and finds the handler by walking the event's composed
path. Two things break across a shadow boundary. A native `change` event is not composed, so it never leaves the
shadow root and the handler never runs. A composed event does leave, but the DOM retargets it, so `event.target`
reads as the shadow host rather than the control, and `ChangeEventArgs.Value` arrives null.

`Scripts/shadowRootEvents.ts` owns the repair. `relayEventsAcrossShadowBoundary(container)` attaches capture
listeners to the content element and re-dispatches an event from the control as a composed copy, which is the
only delivery that carries the control's own value once Blazor has already read the event. Where the copy is not
needed -- a composed `input`, which Blazor reads in the bubble phase, after the relay's own capture listener has
written the event's `target` as the real origin -- the relay patches `target` and leaves the event alone.

A composed `change` is the one shape that costs a second handler invocation. Blazor registers `change` on the
document in the capture phase, and capture reaches the document before it reaches the panel container, so C#
has already read the retargeted target by the time the relay runs. Nothing inside the shadow tree can get ahead
of that, so the copy is the only delivery that works, and the first, valueless invocation still happens. No
native control raises a composed `change`; a custom element can. `listItemPanelWidget.ts`
calls it for every panel content channel that carries Blazor-rendered markup: the `containerId` element and both
`ElementReference` shapes. Any other library code that hands a Blazor element to ArcGIS and expects it to stay
interactive has to call `relayEventsAcrossShadowBoundary` too; `expandWidget.ts` moves `ChildContent` markup the
same way today and does not, so `change` and `input` handlers there have the same defect.

Only value-bearing events need the relay. Click, pointer, key, and wheel events are composed already, and their
event arguments never read the target.

## JSON Serialization
- All `enum` types should be marked with the `[JsonConverter(typeof(EnumMemberConverter<{YourType}>))]` attribute, and every member should carry `[EnumMember(Value = "<ArcGIS literal>")]`. The literal is the only place a member's wire spelling is decided.
- Inherited Types sometimes require custom `JsonConverter` implementations to avoid serializing as the base type. See `LayerConverter` as an example.
- If you want to avoid passing `null` properties, mark properties with `[JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]`.
  However, this will also be dealt with in the next section about `Converting GeoBlazor Objects to ArcGIS`.

## Converting GeoBlazor Objects to ArcGIS
- Simple/primitive values can be easily copied from a C# object to an ArcGIS object. However, complex objects tend to fail, for several reasons outlined below.
- Setting a value in an ArcGIS object to `null` or even `undefined` explicitly can cause it to fail silently. 
  Instead, use a `properties` object to hold the values, and only set the properties that are not `null` or `undefined`.
  We have `hasValue` as a convenience method for making this clear (yes, this is equivalent to `if(value)` but more
  explicit).

  ```js
    let properties: any = {};
  
    if (hasValue(dotNetObject.title)) {
        properties.title = dotNetObject.title;
    }
  
    if (hasValue(dotNetObject.content)) {
        properties.content = dotNetObject.content;
    }
  
    if (hasValue(dotNetObject.outFields)) {
        properties.outFields = dotNetObject.outFields;
    }
  
    if (hasValue(dotNetObject.overwriteActions)) {
        properties.overwriteActions = dotNetObject.overwriteActions;
    }
  
    if (hasValue(dotNetObject.returnGeometry)) {
        properties.returnGeometry = dotNetObject.returnGeometry;
    }
    let template = new PopupTemplate(properties)
  
    return template;
  ```
  - Check the for `undefined` and `null` before setting the value.
  ```js
    if (popupTemplateObject.title !== undefined && popupTemplateObject.title !== null) {
        template.title = popupTemplateObject.title;
    }
  ```
  - Several of the TypeScript files have a shorthand function for this called `hasValue`.
  ```js
    if (hasValue(popupTemplateObject.title)) {
        template.title = popupTemplateObject.title;
    }
  ```
- The GeoBlazor C# types are serialized with a `Guid` `id` property. This is used to store and find references between
  the two languages. However, this may also be causing some issues when simply "setting" a dotnet object to an ArcGIS object.
  ArcGIS _tries_ to auto-cast objects, but unknown properties could cause it to fail.
- The suggested pattern for creating a complex ArcGIS object is to define a `buildJs...` function in `jsBuilder.ts`. This
  gives you a place to implement the null checks and other conversion logic necessary. You may have to use several nested `buildJs...` functions.

## Converting ArcGIS Objects to GeoBlazor Objects
- While it is not as common, there are times when you need to convert an ArcGIS object to a GeoBlazor object. This is usually
  done when an event is fired from the JavaScript side, and you need to pass the object back to C#.
- The JsonSerializer _may_ handle the ArcGIS object correctly
- If not, you can define a `buildDotNet...` function in `dotNetBuilder.ts` to do any necessary conversions.

## The JavaScript Wrapper Pattern
- In order to call methods on an ArcGIS object, you need a reference to the JS object. However, as described above, we
  often need a "shim" layer in which to cast arguments from a GeoBlazor object to an ArcGIS object. For objects like `Layers`
  and `Widgets`, this is often done by providing a `wrapper`. This is a separate TypeScript class file that has a reference
  to the original JS object, and replicates the method calls while allows for building custom types. See `featureLayerWrapper.ts` for an example.
- If an object has no functions that we want to support, or if the functions only take primitive types, you do not really need a wrapper.

## Development Process
- Identify a feature in the ArcGIS JavaScript SDK that you want to support in GeoBlazor
- If there is no related issue, create one and assign it to yourself
- Create a new branch for your work with the pattern `feature/{issue-number}_{short-description}`
- Find a relevant sample from the ArcGIS JavaScript SDK, if one exists
- Create a new sample page in the [GeoBlazor-Samples](https://github.com/dymaptic/GeoBlazor-Samples) repository under `samples/core/dymaptic.GeoBlazor.Core.Sample.Shared/Pages`. Use the same header pattern as other samples
  - The links in the sample header should point to a) the JS sample page and b) the data source (e.g., feature service) used, if available
- Implement the necessary C# classes and methods to support the feature
- Implement TypeScript functions and classes if necessary for your C# classes to call and use. See the `Widgets` and `Layers` details below for more examples
- If possible, flesh out all properties and methods from ArcGIS classes in your C# implementation, even if they are not directly used in the sample
- Write unit tests in `dymaptic.GeoBlazor.Tests.Blazor.Shared` to test your new classes and methods

### Adding a New Layer Type
- Create a new C# class in the `dymaptic.GeoBlazor/Components/Layers` folder that inherits from `Layer`.
- Implement the `LayerType` property. The type value should match the layer `type` value in ArcGIS.
  ```csharp
    /// <inheritdoc />
    [JsonPropertyName("type")]
    public override string LayerType => "layer-type";
  ```
- Add your new layer type to `LayerConverter` for serialization.
- Implement all properties from the ArcGIS Layer class. Use the `MapComponents` rules outlined above.
- Add your layer to the switch statement in the `createLayer` function of `arcGisJsInterop.ts`. Use the `Converting GeoBlazor Objects to ArcGIS` rules outlined above.
- If the layer has methods that we want to support, create a `wrapper` class for it. See `The JavaScript Wrapper Pattern` above.
- Create a new Layer samples page in the [GeoBlazor-Samples](https://github.com/dymaptic/GeoBlazor-Samples) repository under `samples/core/dymaptic.GeoBlazor.Core.Sample.Shared/Pages`. Also add to the `NavMenu.razor`.
- Create a new unit test in `dymaptic.GeoBlazor.Tests.Blazor.Shared/Components/LayerTests.razor`.

### Adding a New Widget
- Create a new C# class in the `dymaptic.GeoBlazor/Components/Widgets` folder that inherits from `Widget`.
- Implement the `WidgetType` property. The type value should match the widget `type` value in ArcGIS.
  ```csharp
    /// <inheritdoc />
    [JsonPropertyName("type")]
    public override string WidgetType => "widget-type";
  ```
- Add your widget to the switch statement in the `createWidget` function of `arcGisJsInterop.ts`. Use the `Converting GeoBlazor Objects to ArcGIS` rules outlined above.
- If the widget has methods that we want to support, create a `wrapper` class for it. See `The JavaScript Wrapper Pattern` above.
- Create a new Widget samples page in the [GeoBlazor-Samples](https://github.com/dymaptic/GeoBlazor-Samples) repository under `samples/core/dymaptic.GeoBlazor.Core.Sample.Shared/Pages`. Also add to the `NavMenu.razor`.
- Alternatively, for simple widgets, you can add them to the `Widgets.razor` sample.
- Create a new unit test in `dymaptic.GeoBlazor.Tests.Blazor.Shared/Components/WidgetTests.razor`.

## Automated Browser Testing

GeoBlazor includes a comprehensive automated testing framework using Playwright and MSTest. For detailed documentation,
see the [Test Automation README](../test/dymaptic.GeoBlazor.Test.Automation/README.md).

### Quick Start

```bash
# Run all automated tests
dotnet test test/dymaptic.GeoBlazor.Test.Automation

# Run with specific test filter
dotnet test --filter "FullyQualifiedName~FeatureLayerTests"

# Run in container mode for CI
dotnet test -e USE_CONTAINER=true
```

### Key Features

- **Auto-generated tests**: A source generator scans test components in `dymaptic.GeoBlazor.Test.Blazor.Shared` and
  generates MSTest classes
- **Browser pooling**: Limits concurrent browser instances to prevent resource exhaustion in CI environments
- **Docker support**: Can run test applications in Docker containers for consistent CI/CD environments
- **Parallel execution**: Tests run in parallel at the method level with browser pool management

### Writing Tests

Create test components in `dymaptic.GeoBlazor.Test.Blazor.Shared/Components/`:

```razor
@inherits TestRunnerBase

[TestMethod]
public async Task MyNewTest()
{
    // Test implementation using GeoBlazor components
    await PassTest();
}
```

### Configuration

Set environment variables for test configuration:

- `ARCGIS_API_KEY`: Required ArcGIS API key
- `GEOBLAZOR_CORE_LICENSE_KEY`: Optional GeoBlazor key; without one the library logs a registration message
- `USE_CONTAINER`: Set to `true` for container mode
- `BROWSER_POOL_SIZE`: Maximum concurrent browsers (default: 2 in CI, 4 locally)
