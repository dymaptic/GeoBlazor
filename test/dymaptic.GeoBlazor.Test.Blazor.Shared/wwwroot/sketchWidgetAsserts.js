import {arcGisObjectRefs, Core, getView} from "./testRunner.js";


export function assertTools(methodName, widgetId, tools) {
    let sketch = arcGisObjectRefs[widgetId];
    if (sketch.availableCreateTools.length !== tools.length) {
        throw new Error(`Expected ${tools.length} tools, got ${sketch.availableCreateTools.length}`);
    }
    for (let i = 0; i < tools.length; i++) {
        let tool = tools[i];
        if (!sketch.availableCreateTools.find(t => t === tool)) {
            throw new Error(`Expected to find ${tool}`);
        }
    }
}

export async function assertVisibleElements(methodName, widgetId, visibleElements) {
    // arcGisObjectRefs holds the <arcgis-sketch> element, which only exposes flattened hideX flags;
    // the real visibleElements tree lives on the underlying ArcGIS widget, built asynchronously.
    let element = arcGisObjectRefs[widgetId];
    if (!element) {
        throw new Error(`Sketch element with id ${widgetId} not found in arcGisObjectRefs`);
    }

    let actual = null;
    for (let i = 0; i < 50; i++) {
        actual = element.widget?.visibleElements ?? null;
        if (actual) break;
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    if (!element.widget) {
        throw new Error(`Sketch element ${widgetId} has no 'widget' property after 5s (element tag: ${element.tagName ?? typeof element})`);
    }
    if (!actual) {
        throw new Error(`Sketch widget ${widgetId} has no 'visibleElements' property after 5s`);
    }
    if (!actual.createTools) {
        throw new Error(`Sketch widget ${widgetId} visibleElements has no 'createTools' object`);
    }
    if (!actual.selectionTools) {
        throw new Error(`Sketch widget ${widgetId} visibleElements has no 'selectionTools' object`);
    }

    const check = (label, expected, found) => {
        if (found !== expected) {
            throw new Error(`Expected ${label} to be ${expected}, got ${found}`);
        }
    };

    check('settingsMenu', visibleElements.settingsMenu, actual.settingsMenu);
    check('duplicateButton', visibleElements.duplicateButton, actual.duplicateButton);
    check('createTools.point', visibleElements.createTools.point, actual.createTools.point);
    check('createTools.polyline', visibleElements.createTools.polyline, actual.createTools.polyline);
    check('createTools.polygon', visibleElements.createTools.polygon, actual.createTools.polygon);
    check('createTools.rectangle', visibleElements.createTools.rectangle, actual.createTools.rectangle);
    check('createTools.circle', visibleElements.createTools.circle, actual.createTools.circle);
    check('selectionTools.rectangleSelection', visibleElements.selectionTools.rectangleSelection,
        actual.selectionTools['rectangle-selection']);
    check('selectionTools.lassoSelection', visibleElements.selectionTools.lassoSelection,
        actual.selectionTools['lasso-selection']);
}

export function canOverrideFeatureSourceInJs(methodName, widgetId, layerId) {
    let widget = arcGisObjectRefs[widgetId];
    widget.snappingOptions.featureSources = [{
        enabled: true,
        layer: arcGisObjectRefs[layerId]
    }]
}

export function createSketch(methodName, widgetId) {
    let sketch = arcGisObjectRefs[widgetId];
    if (!sketch) {
        throw new Error(`Sketch widget with id ${widgetId} not found`);
    }
    sketch.create("point");
}

// A snapping feature source must carry the live ArcGIS layer, not the serialized C# projection of it.
// The projection's `id` is the GeoBlazor Guid, so handing it over leaves snapping matching nothing at all - the
// failure is silent, which is why the check compares object identity against the registered layer rather than
// only reading an id back.
export function assertSnappingFeatureSourceIsLiveLayer(methodName, widgetId, layerId) {
    const widget = arcGisObjectRefs[widgetId];
    const layer = arcGisObjectRefs[layerId];

    if (!widget) {
        throw new Error(`Sketch widget with id ${widgetId} not found in arcGisObjectRefs`);
    }
    if (!layer) {
        throw new Error(`Layer with id ${layerId} not found in arcGisObjectRefs`);
    }

    const sources = widget.snappingOptions?.featureSources;

    if (!sources || sources.length === 0) {
        throw new Error(`Sketch widget ${widgetId} has no snappingOptions.featureSources`);
    }

    const sourceLayer = sources[0].layer;

    if (sourceLayer !== layer) {
        // Report identifying fields, not the object: a live ArcGIS layer holds circular references, so
        // JSON.stringify on one throws instead of describing the mismatch.
        const found = sourceLayer === undefined
            ? "unset"
            : `${sourceLayer?.declaredClass ?? typeof sourceLayer} id=${sourceLayer?.id}`;

        throw new Error(`Expected featureSources[0].layer to be the live ArcGIS layer ${layerId}, `
            + `but it is ${found}`);
    }
    if (typeof sourceLayer.declaredClass !== "string" || !sourceLayer.declaredClass.startsWith("esri.layers.")) {
        throw new Error(`Expected featureSources[0].layer to be an ArcGIS layer, found ${sourceLayer.declaredClass}`);
    }
}

export function assertSketchLayer(methodName, widgetId, layerId) {
    let sketch = arcGisObjectRefs[widgetId];
    let layer = arcGisObjectRefs[layerId];
    if (!sketch) {
        throw new Error(`Sketch widget with id ${widgetId} not found`);
    }
    if (!layer) {
        throw new Error(`Layer with id ${layerId} not found`);
    }
    if (sketch.layer !== layer) {
        throw new Error(`Expected SketchWidget.layer to be the ArcGIS layer reference ${layerId}`);
    }
    if (sketch.layer.declaredClass !== "esri.layers.GraphicsLayer") {
        throw new Error(`Expected SketchWidget.layer to be an ArcGIS GraphicsLayer but found ${sketch.layer.declaredClass}`);
    }
}

// The graphic this driver put on each sketch layer, so a later update or delete acts on the very same
// graphic the way the widget would.
const driverGraphics = new Map();

// The interop recorder the draw driver leaves installed until its call report is collected.
let activeRecorder = null;

const RED_FILL = [255, 0, 0, 0.25];
const BLUE_FILL = [0, 0, 255, 0.25];

// The ring a draw carries at its start and active states, and the ring it finishes with. The completed ring has
// one more vertex and reaches further north and east, so a graphic built from either one is distinguishable.
const PARTIAL_DRAW_RING = [[-100, 40], [-100, 40.5], [-99.5, 40.5], [-100, 40]];
const COMPLETED_DRAW_RING = [[-100, 40], [-100, 41], [-99, 41], [-99, 40], [-100, 40]];

function buildPolygonGraphic(fillColor) {
    const {Graphic, Polygon} = Core;

    return new Graphic({
        geometry: new Polygon({
            rings: [[[-100, 40], [-100, 41], [-99, 41], [-99, 40], [-100, 40]]],
            spatialReference: {wkid: 4326}
        }),
        symbol: {
            type: "simple-fill",
            color: fillColor,
            outline: {color: fillColor.slice(0, 3).concat(1), width: 1}
        }
    });
}

// Records every C# method the drivers' flows call, so a failure can say where the chain stopped. Both sketch
// drivers watch the same references and put them back the same way, so the recorder lives here once.
function watchDotNetCalls(widgetId, dotNetRefs, jsObjectRefs) {
    const calls = [];
    const spied = [];
    const spyOn = (reference) => {
        if (!reference || typeof reference.invokeMethodAsync !== 'function') {
            return;
        }

        const original = reference.invokeMethodAsync.bind(reference);

        try {
            reference.invokeMethodAsync = (method, ...args) => {
                calls.push(method);

                return original(method, ...args);
            };
            spied.push(() => {
                reference.invokeMethodAsync = original;
            });
        } catch {
            // a read-only reference object: no spy, the run still works
        }
    };

    for (const id in dotNetRefs) {
        spyOn(dotNetRefs[id]);
    }
    spyOn(jsObjectRefs[widgetId]?.dotNetComponentReference);

    return {
        calls,
        restore: () => {
            for (const restoreOne of spied) {
                restoreOne();
            }
        }
    };
}

// Drives one sketch graphics event end to end without a human drawing, so the GeoBlazor event listener,
// the C# handlers and any graphics registration all run for real:
//   create - puts a red polygon on the sketch's layer and dispatches `arcgisCreate`, as the widget does
//            when the user finishes a rectangle;
//   update - recolors that polygon blue and dispatches `arcgisUpdate`, as the widget does when the user
//            finishes reshaping;
//   delete - takes the polygon off the layer and dispatches `arcgisDelete`, as the widget does when the
//            user deletes the selection;
//   undo   - takes the polygon back off the layer and dispatches `arcgisUndo`, which names no graphic.
// The returned report names every C# method the flow called, so a failure can say where the chain stopped.
export async function dispatchSketchGraphicEvent(widgetId, layerId, eventKind, keepRecording = false) {
    const {dotNetRefs, jsObjectRefs, lookupGeoBlazorId} = Core;
    const sketch = arcGisObjectRefs[widgetId];
    const layer = arcGisObjectRefs[layerId];

    if (!sketch) {
        throw new Error(`Sketch widget with id ${widgetId} not found`);
    }
    if (!layer) {
        throw new Error(`Layer with id ${layerId} not found`);
    }

    // The recorder stays installed past this call, as in the draw driver: a registration queued behind this event's
    // own one starts only after its round trip, so a count read here could miss it. The caller collects instead.
    restoreActiveRecorder();
    const recorder = watchDotNetCalls(widgetId, dotNetRefs, jsObjectRefs);
    activeRecorder = recorder;
    const calls = recorder.calls;

    const key = `${widgetId}|${layerId}`;
    let graphic = driverGraphics.get(key);
    let eventName;
    let detail;
    let expectedCSharpHandler;

    switch (eventKind) {
        case "create":
            graphic = buildPolygonGraphic(RED_FILL);
            driverGraphics.set(key, graphic);
            layer.add(graphic);
            eventName = "arcgisCreate";
            detail = {graphic, state: "complete", tool: "rectangle", type: "create"};
            expectedCSharpHandler = "OnJsCreate";
            break;
        case "update":
            if (!graphic) {
                throw new Error("The update event needs a graphic the create event put on the layer first");
            }
            graphic.symbol = {
                type: "simple-fill",
                color: BLUE_FILL,
                outline: {color: BLUE_FILL.slice(0, 3).concat(1), width: 1}
            };
            eventName = "arcgisUpdate";
            detail = {graphics: [graphic], state: "complete", tool: "reshape", aborted: false, type: "update"};
            expectedCSharpHandler = "OnJsUpdate";
            break;
        case "delete":
            if (!graphic) {
                throw new Error("The delete event needs a graphic the create event put on the layer first");
            }
            layer.remove(graphic);
            eventName = "arcgisDelete";
            detail = {graphics: [graphic], tool: "edit", type: "delete"};
            expectedCSharpHandler = "OnJsDelete";
            break;
        case "undo":
            // An undo of the create takes the graphic back off the layer and reports no graphic of its own, which
            // is why the layer's contents have to be reconciled from the layer instead of from the event.
            if (!graphic) {
                throw new Error("The undo event needs a graphic the create event put on the layer first");
            }
            layer.remove(graphic);
            eventName = "arcgisUndo";
            detail = {tool: "rectangle", type: "undo"};
            expectedCSharpHandler = "OnJsUndo";
            break;
        default:
            throw new Error(`Unknown sketch graphics event kind '${eventKind}'`);
    }

    let failed = false;

    try {
        sketch.dispatchEvent(new CustomEvent(eventName, {detail}));

        for (let i = 0; i < 60 && !calls.includes(expectedCSharpHandler); i++) {
            await new Promise(resolve => setTimeout(resolve, 50));
        }

        return JSON.stringify({
            eventKind,
            layerGraphicCount: layer.graphics.length,
            layerType: layer.type,
            graphicLayerId: lookupGeoBlazorId(layer),
            calls,
            reachedCSharpHandler: calls.includes(expectedCSharpHandler),
            calledRegisterGraphicFromJs: calls.includes("RegisterGraphicFromJs")
        });
    } catch (error) {
        failed = true;

        throw error;
    } finally {
        // A caller that reads the call report after the event keeps the recorder; every other caller restores it here,
        // so no test leaves the shared interop references wrapped for the next one. A failed run always restores.
        if (!keepRecording || failed) {
            restoreActiveRecorder();
        }
    }
}

// Drives a whole draw rather than one event: SketchViewModel reports `create` once per state while a shape is
// drawn -- `start` on the first vertex, `active` for later vertices and cursor moves, `complete` when it
// finishes -- and every one of them carries the same createGraphic, which only joins the target layer when the
// shape completes. This replays that sequence with one graphic whose geometry grows, so a readback taken
// mid-draw shows up as a C# graphic left holding the shape an earlier state carried.
export async function dispatchSketchCreateDraw(widgetId, layerId, endState = "complete") {
    const {dotNetRefs, jsObjectRefs, lookupGeoBlazorId} = Core;
    const sketch = arcGisObjectRefs[widgetId];
    const layer = arcGisObjectRefs[layerId];

    if (!sketch) {
        throw new Error(`Sketch widget with id ${widgetId} not found`);
    }
    if (!layer) {
        throw new Error(`Layer with id ${layerId} not found`);
    }

    // The recorder stays installed past this call: the completed shape's registration is queued, and the caller
    // reads the call report only once C# confirms the finished geometry, so collecting here could miss it.
    restoreActiveRecorder();
    const recorder = watchDotNetCalls(widgetId, dotNetRefs, jsObjectRefs);
    activeRecorder = recorder;
    const calls = recorder.calls;

    const {Graphic, Polygon} = Core;
    const graphic = new Graphic({
        symbol: {
            type: "simple-fill",
            color: RED_FILL,
            outline: {color: RED_FILL.slice(0, 3).concat(1), width: 1}
        }
    });
    driverGraphics.set(`${widgetId}|${layerId}`, graphic);

    // The geometry the sketch holds at each state, growing exactly as it grows the create graphic.
    // A canceled draw ends with the partial shape and never joins the layer.
    const drawSteps = endState === "cancel"
        ? [
            {state: "start", ring: null},
            {state: "active", ring: PARTIAL_DRAW_RING},
            {state: "cancel", ring: PARTIAL_DRAW_RING}
        ]
        : [
            {state: "start", ring: null},
            {state: "active", ring: PARTIAL_DRAW_RING},
            {state: "active", ring: PARTIAL_DRAW_RING},
            {state: "complete", ring: COMPLETED_DRAW_RING}
        ];

    try {
        for (const step of drawSteps) {
            graphic.geometry = step.ring === null ? null : new Polygon({
                rings: [step.ring],
                spatialReference: {wkid: 4326}
            });

            if (step.state === "complete") {
                // The sketch adds the finished graphic to its layer before it reports the completion.
                layer.add(graphic);
            }

            sketch.dispatchEvent(new CustomEvent("arcgisCreate", {
                detail: {graphic, state: step.state, tool: "rectangle", type: "create"}
            }));

            // One turn of the page's event loop per state, as there is while a person draws.
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        for (let i = 0; i < 60 && !calls.includes("OnJsCreate"); i++) {
            await new Promise(resolve => setTimeout(resolve, 50));
        }

        // Registrations are queued one behind another per layer, so wait for the report to stop growing rather than
        // for a fixed delay, which can expire while a registration is still in flight.
        let previous = -1;
        let quiet = 0;

        for (let i = 0; i < 30 && quiet < 3; i++) {
            await new Promise(resolve => setTimeout(resolve, 100));

            if (calls.length === previous) {
                quiet++;
            } else {
                previous = calls.length;
                quiet = 0;
            }
        }

        return JSON.stringify({
            layerGraphicCount: layer.graphics.length,
            layerType: layer.type,
            graphicLayerId: lookupGeoBlazorId(layer),
            calls,
            reachedCSharpHandler: calls.includes("OnJsCreate"),
            calledRegisterGraphicFromJs: calls.includes("RegisterGraphicFromJs")
        });
    } catch (error) {
        // A failed run leaves nothing installed for the next test to trip over.
        restoreActiveRecorder();

        throw error;
    }
}

// The C# methods the last draw recorded, read after the C# side confirmed the finished geometry so every queued
// registration has landed. Restores the interop spies a previous call installed.
export function collectSketchCalls() {
    const calls = activeRecorder?.calls ?? [];
    restoreActiveRecorder();

    return JSON.stringify({calls});
}

function restoreActiveRecorder() {
    activeRecorder?.restore();
    activeRecorder = null;
}

// Drives a whole draw through a SketchViewModel. A view model has no wrapper listener, and the SketchWidget it belongs
// to here has no layer, so the completing state's finished shape reaches C# only through the shared event builder.
export async function dispatchSketchViewModelCreateDraw(viewModelId, layerId) {
    const {dotNetRefs, jsObjectRefs, lookupGeoBlazorId} = Core;
    const viewModel = arcGisObjectRefs[viewModelId];
    const layer = arcGisObjectRefs[layerId];

    if (!viewModel) {
        throw new Error(`SketchViewModel with id ${viewModelId} not found`);
    }
    if (!layer) {
        throw new Error(`Layer with id ${layerId} not found`);
    }

    restoreActiveRecorder();
    const recorder = watchDotNetCalls(viewModelId, dotNetRefs, jsObjectRefs);
    activeRecorder = recorder;
    const calls = recorder.calls;

    const {Graphic, Polygon} = Core;
    const graphic = new Graphic({
        symbol: {
            type: "simple-fill",
            color: RED_FILL,
            outline: {color: RED_FILL.slice(0, 3).concat(1), width: 1}
        }
    });
    driverGraphics.set(`${viewModelId}|${layerId}`, graphic);

    const drawSteps = [
        {state: "start", ring: null},
        {state: "active", ring: PARTIAL_DRAW_RING},
        {state: "complete", ring: COMPLETED_DRAW_RING}
    ];

    try {
        for (const step of drawSteps) {
            graphic.geometry = step.ring === null ? null : new Polygon({
                rings: [step.ring],
                spatialReference: {wkid: 4326}
            });

            if (step.state === "complete") {
                // The view model adds the finished graphic to its layer before it reports the completion.
                layer.add(graphic);
            }

            // A view model is an Accessor, not an element, so its event is emitted rather than dispatched.
            viewModel.emit("create", {graphic, state: step.state, tool: "rectangle", type: "create"});

            await new Promise(resolve => setTimeout(resolve, 200));
        }

        for (let i = 0; i < 200 && !calls.includes("OnJsCreate"); i++) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        return JSON.stringify({
            layerGraphicCount: layer.graphics.length,
            graphicLayerId: lookupGeoBlazorId(layer),
            builderLayerId: Core.jsObjectRefs[viewModelId]?.layerId ?? null,
            declaredClass: viewModel.declaredClass ?? null,
            layerBound: viewModel.layer === layer,
            calls,
            reachedCSharpHandler: calls.includes("OnJsCreate"),
            calledRegisterGraphicFromJs: calls.includes("RegisterGraphicFromJs")
        });
    } catch (error) {
        restoreActiveRecorder();

        throw error;
    }
}

export function readSketchWidgetViewModelState(widgetId) {
    // arcGisObjectRefs holds the arcgis-sketch element. Its mirrored viewModel is the member the generated
    // wrapper's setViewModel writes; element.widget is the internal widget proxy, which the element's mirror
    // property does not propagate into.
    const element = arcGisObjectRefs[widgetId];

    return JSON.stringify({
        found: !!element,
        hasViewModel: !!element?.viewModel
    });
}

// ArcGIS's arcgis-sketch element creates and adds its own graphics layer when it becomes ready without one,
// so a SketchWidget with no Layer or LayerId still has somewhere to draw. GeoBlazor never registers that
// layer, so the C# widget's own Layer stays null even though the JavaScript widget has one.
export function assertDefaultSketchLayer(methodName, widgetId) {
    let element = arcGisObjectRefs[widgetId];
    if (!element) {
        throw new Error(`Sketch element with id ${widgetId} not found in arcGisObjectRefs`);
    }

    let layer = element.widget?.layer;
    if (!layer) {
        throw new Error(`Sketch widget ${widgetId} has no layer at all, so a sketched graphic would be discarded`);
    }
    if (layer.declaredClass !== "esri.layers.GraphicsLayer") {
        throw new Error(`Expected the widget's own layer to be an ArcGIS GraphicsLayer but found ${layer.declaredClass}`);
    }
    if (!element.widget.view?.map?.allLayers?.includes(layer)) {
        throw new Error("Expected the Sketch widget's own layer to be added to the map");
    }
}
