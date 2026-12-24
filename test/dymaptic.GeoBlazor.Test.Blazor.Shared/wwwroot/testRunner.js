export let Core;
export let arcGisObjectRefs;
let Color;
export let Portal;
export let SimpleRenderer;

let esriConfig;

export function initialize(core) {
    Core = core;
    arcGisObjectRefs = Core.arcGisObjectRefs;
    Color = Core.Color;
    Portal = Core.Portal;
    SimpleRenderer = Core.SimpleRenderer;
    esriConfig = Core.esriConfig;
    routeOgcRequestsThroughTestProxy();
    setWaitCursor();
}

// WFS and WMS servers do not send CORS headers, so the test host serves them through its /proxy endpoint.
let proxyInterceptorInstalled = false;
function routeOgcRequestsThroughTestProxy() {
    // initialize runs once per test class, and a second interceptor would prefix the proxy URL again.
    if (proxyInterceptorInstalled) return;
    proxyInterceptorInstalled = true;
    esriConfig.request.interceptors.push({
        before: (params) => {
            let service = getCaseInsensitive(params.requestOptions.query, 'service');
            if (service === 'wfs' || service === 'wms') {
                let path = params.url.replace('https://', '');
                params.url = `https://${location.host}/proxy?url=${path}`;
            }
        }
    });
}

function getCaseInsensitive(obj, key) {
    if (obj && typeof obj === "object") {
        const lowerKey = key.toLowerCase();
        for (const k in obj) {
            if (k.toLowerCase() === lowerKey) {
                return obj[k].toLowerCase();
            }
        }
    }
    return undefined;
}

export function setWaitCursor(wait) {
    if (wait) {
        document.body.style.cursor = 'wait';
    } else {
        document.body.style.cursor = 'default';
    }
}

export function setJsTimeout(time, methodName) {
    delete timeouts[methodName];
    setTimeout(() => {
        timeouts[methodName] = true;
    }, time);
}

export function timeoutComplete(methodName) {
    return timeouts[methodName] === true;
}

let timeouts = {};

export async function dispatchEvent(methodName, objectId, eventName) {
    let obj = arcGisObjectRefs[objectId];
    let event = new Event(eventName);
    obj.dispatchEvent(event);
}
export function assertBasemapHasTwoLayers(methodName) {
    let view = getView(methodName);
    if (view.map.basemap.baseLayers.length !== 2) {
        throw new Error("Basemap does not have two layers");
    }
}

// Find a custom element anywhere in the composed tree. Several ArcGIS map components reparent
// their slotted children into their own (open) shadow root, where `document.querySelector` cannot
// see them, so a light-DOM lookup reports "not rendered" for a widget that is on screen. The
// assertions below ask whether the widget rendered, not where the DOM put it.
export function queryComposed(selector, root = document) {
    function walk(scope, depth) {
        if (depth > 6) return null;
        let hit = scope.querySelector(selector);
        if (hit) return hit;
        if (scope.shadowRoot) {
            let found = walk(scope.shadowRoot, depth + 1);
            if (found) return found;
        }
        for (let el of scope.querySelectorAll('*')) {
            if (el.shadowRoot) {
                let found = walk(el.shadowRoot, depth + 1);
                if (found) return found;
            }
        }
        return null;
    }
    return walk(root, 0);
}

// Summarize what the page actually rendered, so a missed widget lookup says what was there instead.
// Without this the failure is a bare "does not exist" with no way to tell a missing render from a
// renamed custom element or a relocated container.
function describeArcGisElements(methodName) {
    let tags = new Set();
    (function walk(root, depth) {
        if (depth > 6) return;
        root.querySelectorAll('*').forEach(el => {
            let tag = el.tagName.toLowerCase();
            if (tag.startsWith('arcgis-')) tags.add(tag);
            if (el.shadowRoot) walk(el.shadowRoot, depth + 1);
        });
    })(document, 0);
    let methodDiv = document.getElementById(methodName);
    let inMethod = methodDiv
        ? [...methodDiv.querySelectorAll('*')]
            .map(e => e.tagName.toLowerCase())
            .filter(t => t.startsWith('arcgis-'))
        : [];
    let containerIds = [...document.querySelectorAll('[id^="widget-container-"], [id^="widget-component-"]')]
        .map(e => e.id);
    let mapHost = document.querySelector('arcgis-map');
    // MapView.razor renders this overlay when View.ErrorMessage is set, which is how a failed view build or a
    // failed widget build reports itself. Its text is the most direct answer to "why is nothing here".
    let overlay = document.querySelector('.geoblazor-validation-message');
    let mapError = overlay ? overlay.textContent.trim().slice(0, 300) : 'none';
    return `arcgis-* in composed tree: [${[...tags].sort().join(', ')}]`
        + `; inside #${methodName}: [${[...new Set(inMethod)].sort().join(', ')}]`
        + `; widget ids: [${containerIds.slice(0, 12).join(', ')}]`
        + `; arcgis-map light children: [${mapHost ? [...mapHost.children].map(c => c.tagName.toLowerCase()).slice(0, 12).join(', ') : 'no arcgis-map'}]`
        + `; view error overlay: [${mapError}]`
}

export function assertWidgetExists(methodName, widgetClass) {
    let view = getView(methodName);
    let widget = view.ui._components.find(c => c.widget?.declaredClass === widgetClass);
    if (widget) return;

    // Fallback: many widgets have migrated to ArcGIS map-components web components
    // (e.g. esri.widgets.Locate -> <arcgis-locate>). Look for the matching custom element.
    // Map "esri.widgets.SomeName" -> "arcgis-some-name".
    let shortName = widgetClass.replace(/^esri\.widgets\./, '');
    let kebab = shortName.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');
    let tag = `arcgis-${kebab}`;

    // A web-component child of the map is not a `widget` on the view's UI entry and it can live in
    // the map component's own (possibly closed) shadow tree, so match the entry's element instead.
    let uiComponents = [...(view.ui?._components ?? []), ...(view.ui?.components ?? [])];
    let uiMatch = uiComponents.find(c => {
        let el = c.element ?? c.widget?.container ?? c.widget?.element ?? c.widget?.node;
        return (el?.tagName ?? '').toLowerCase() === tag;
    });
    if (uiMatch) return;

    let testDiv = document.getElementById(methodName);
    if (testDiv && testDiv.querySelector(tag)) return;
    if (queryComposed(tag)) return;

    throw new Error(`Widget ${widgetClass} does not exist (looking for <${tag}>). ${describeArcGisElements(methodName)}`);
}

// A generated collection-returning callback has to answer ArcGIS with an array. An empty result used to fall off the
// end of the closure and hand back undefined, which BasemapGallery's `basemaps.addMany` and WMSLayer's popup code do
// not accept. The search widget's own `_formatSourceResponse` reads `value || []` and so hides that difference from
// anything asserted through SearchWidget.Suggest; ask the source itself to see the answer the widget was given.
export async function assertSearchSourceAnswersAnArray(methodName, expectedCount) {
    // V5 renders the search widget as the <arcgis-search> map component, whose wrapper forwards the widget's own
    // `sources`; a legacy esri.widgets.Search on the view's UI is the other shape this has to serve.
    let view = getView(methodName);
    let search = view.ui._components.find(c => c.widget?.declaredClass === 'esri.widgets.Search')?.widget
        ?? document.getElementById(methodName)?.querySelector('arcgis-search')
        ?? queryComposed('arcgis-search');
    if (!search) {
        throw new Error(`No search widget to read a source from. ${describeArcGisElements(methodName)}`);
    }

    let sources = search.sources;
    let source = sources?.getItemAt ? sources.getItemAt(0) : sources?.[0];
    if (!source) throw new Error(`The search widget has no source to ask for suggestions.`);

    let suggestions = await source.getSuggestions({ suggestTerm: 'test', maxSuggestions: 5 });
    if (!Array.isArray(suggestions)) {
        throw new Error(`The source answered ${typeof suggestions} (${String(suggestions)}) where ArcGIS expects an `
            + `array of suggestions.`);
    }

    if (suggestions.length !== expectedCount) {
        throw new Error(`The source answered ${suggestions.length} suggestions where ${expectedCount} were expected.`);
    }
}

// Assert a specific custom element (by tag name) rendered for the test. Use this for
// map-component widgets whose tag can't be reliably derived from an "esri.widgets.*" class
// name (e.g. the "2D" widgets, where the kebab fallback in assertWidgetExists is wrong).
export function assertElementExistsByTag(methodName, tag) {
    let testDiv = document.getElementById(methodName);
    if (testDiv && testDiv.querySelector(tag)) return;
    if (queryComposed(tag)) return;

    throw new Error(`Element ${tag} does not exist. ${describeArcGisElements(methodName)}`);
}

export function assertGraphicExistsInView(methodName, geometryType, count) {
    let view = getView(methodName);
    let graphics = view.graphics.items.filter(g => g.geometry.type === geometryType);
    if (graphics.length !== count) {
        throw new Error(`Expected ${count} graphics of type ${geometryType} but found ${graphics.length}`);
    }
}

// Reads a rendered graphic's geometry straight off the ArcGIS object graph, because a geometry replaced
// through Graphic.SetGeometry lives only on the JavaScript side: the call can return while the graphic still
// holds its old geometry, which is exactly how the circle defect hid (it never moved, and the throw happened
// inside the call only because the ring builder read an empty array). A circle arrives at ArcGIS as a polygon
// carrying a center and a radius, so those two values are what prove it moved.
export function assertGraphicCircleGeometry(methodName, graphicId, expectedX, expectedY, expectedRadius) {
    let graphic = arcGisObjectRefs[graphicId];
    if (!graphic) {
        throw new Error(`No rendered graphic carries id ${graphicId}, so the circle was never added. ` +
            describeArcGisElements(methodName));
    }

    let geometry = graphic.geometry;
    let center = geometry?.center;
    if (!center) {
        throw new Error(`The rendered graphic's geometry is ${geometry?.type ?? 'missing'} with no center, so ` +
            `SetGeometry did not replace it with the circle.`);
    }

    if (center.x !== expectedX || center.y !== expectedY) {
        throw new Error(`The rendered circle is centered at (${center.x}, ${center.y}), not ` +
            `(${expectedX}, ${expectedY}), so its geometry did not move.`);
    }

    if (geometry.radius !== expectedRadius) {
        throw new Error(`The rendered circle's radius is ${geometry.radius}, not ${expectedRadius}.`);
    }
}

export async function assertGraphicExistsInLayer(methodName, layerId, geometryType, count) {
    let layer = arcGisObjectRefs[layerId];
    let graphics;
    if (layer.declaredClass === 'esri.layers.FeatureLayer') {
        let featureSet = await layer.queryFeatures();
        graphics = featureSet.features;
    } else {
        graphics = layer.graphics.items.filter(g => g.geometry.type === geometryType);
    }

    if (graphics.length !== count) {
        throw new Error(`Expected ${count} graphics of type ${geometryType} but found ${graphics.length}`);
    }
}

// ArcGIS has no public API that reports what a layer view has highlighted, so this reads the layer view's
// highlight counter, keyed by object ID (verified against @arcgis/core 5.1.17). If ArcGIS renames that internal,
// the assert fails saying so rather than passing vacuously.
export function assertFeaturesHighlighted(methodName, layerId, highlightedIds, notHighlightedIds) {
    const view = getView(methodName);
    const layer = arcGisObjectRefs[layerId];
    const layerView = view.allLayerViews.find(lv => lv.layer === layer);
    if (!layerView) {
        throw new Error(`No layer view found for layer ${layerId}.`);
    }

    const counters = layerView._highlightCounter?._idToCounters?._map;
    if (!(counters instanceof Map)) {
        throw new Error('The ArcGIS layer view no longer exposes _highlightCounter._idToCounters._map; update this assert.');
    }

    // An object ID can be held as a number or, when the attribute crossed as text, as a string.
    const isHighlighted = id => counters.has(id) || counters.has(String(id));
    const missing = highlightedIds.filter(id => !isHighlighted(id));
    const unexpected = notHighlightedIds.filter(id => isHighlighted(id));
    if (missing.length > 0 || unexpected.length > 0) {
        throw new Error(`Expected highlighted [${highlightedIds}] and not [${notHighlightedIds}]; ` +
            `highlighted keys are [${[...counters.keys()].map(k => `${typeof k}:${k}`)}].`);
    }
}

// Compares the properties C# set on `dnSymbol` against the matching ArcGIS symbol. `dnSymbol` is the
// serialized C# symbol, so a value nested inside it (a fill symbol's `outline`, say) arrives as a plain
// object while ArcGIS holds a typed symbol of its own class; those are compared property by property
// instead of by `toString()`, which only ever reported "[object Object]" vs "[object SimpleLineSymbol]".
function compareSymbolProperties(jsSymbol, dnSymbol, path) {
    Object.getOwnPropertyNames(dnSymbol).forEach((propertyName) => {
        let expected = dnSymbol[propertyName];
        let actual = jsSymbol?.[propertyName];

        // C#-only members are never present on the ArcGIS symbol, so they must be skipped before the
        // nested-object branch below: they arrive as objects and would otherwise be recursed into.
        switch (propertyName) {
            case "id":
            case "layerId":
            case "viewId":
            case "proProperties":
            case "dotNetComponentReference":
            case "geoBlazorClassName": // C#-only MapComponent dispatch marker, never present on the ArcGIS symbol
            case "jsComponentReference": // C#-only interop reference, never present on the ArcGIS symbol
                return;
        }

        // A nested symbol-like object: recurse so the leaf values (color, width, ...) are what get compared.
        if (expected !== null && typeof expected === 'object' && !Array.isArray(expected)) {
            if (actual === null || typeof actual !== 'object') {
                throw new Error(`Expected symbol property ${path}.${propertyName} to be an object but found ${actual}`);
            }
            compareSymbolProperties(actual, expected, `${path}.${propertyName}`);
            return;
        }

        let isMatch = false;
        switch (propertyName) {
            case "color":
            case "backgroundColor":
            case "borderLineColor":
            case "haloColor":
                let dnColor = new Color(expected);
                if (actual?.toHex() === dnColor.toHex()) {
                    isMatch = true;
                }
                break;
            case "lineWidth":
                let lineVal = expected;

                if (lineVal.includes("px")) {
                    lineVal = lineVal.replace("px", "");
                    lineVal = lineVal * 0.75;
                } else {
                    lineVal = lineVal.replace("pt", "");
                }

                // noinspection EqualityComparisonWithCoercionJS
                isMatch = actual == lineVal;
                break;
            case "xOffset":
            case "yOffset":
                let val = expected;

                if (val.includes("px")) {
                    val = val.replace("px", "");
                    val = val * 0.75;
                } else {
                    val = val.replace("pt", "");
                }

                // noinspection EqualityComparisonWithCoercionJS
                isMatch = jsSymbol?.[propertyName.toLowerCase()] == val;
                break;
            case "font":
                isMatch = actual?.family === expected.family;
                break;
            default:
                isMatch = actual?.toString() === expected?.toString();
                break;
        }

        if (!isMatch) {
            throw new Error(`Expected symbol property ${path}.${propertyName} to be ${expected} but found ${actual}`);
        }
    });
}

export function assertSymbolOnLayer(methodName, layerId, symbolType, dnSymbol) {
    let layer = arcGisObjectRefs[layerId];
    if (layer.renderer.symbol.type !== symbolType) {
        throw new Error(`Expected symbol type ${symbolType} but found ${layer.renderer.symbol.type}`);
    }

    if (dnSymbol !== undefined && dnSymbol !== null) {
        compareSymbolProperties(layer.renderer.symbol, dnSymbol, 'symbol');
    }
}

export function assertLayerExists(methodName, layerType) {
    let view = getView(methodName);
    let layers = view.map.layers;
    for (let i = 0; i < layers.items.length; i++) {
        let layer = layers.items[i];
        if (layer.type === layerType) {
            return;
        }
    }

    throw new Error(`Expected layer of type ${layerType} but found none`);
}

export function assertMapLayerCount(methodName, expectedCount) {
    let view = getView(methodName);
    let count = view.map?.layers?.items?.length ?? 0;

    if (count !== expectedCount) {
        throw new Error(`Expected map to have ${expectedCount} layers but found ${count}`);
    }
}

export async function assertGroundHasElevationLayer(methodName) {
    let view = getView(methodName);
    let layer = view.map.ground.layers.find(l => l.type === 'elevation');
    if (layer === undefined) {
        throw new Error('Expected an elevation layer in map.ground.layers but found none');
    }

    // ArcGIS loads every ground layer itself, so a plain object that is not a real ElevationLayer fails here.
    await layer.load();
}

export function assertGroupLayerHasLayer(methodName, layerType) {
    let view = getView(methodName);
    let layers = view.map.layers;
    let groupLayer = layers.find(l => l.type === 'group');
    if (groupLayer === undefined) {
        throw new Error(`Expected group layer but found none`);
    }
    for (let i = 0; i < groupLayer.layers.items.length; i++) {
        let layer = groupLayer.layers.items[i];
        if (layer.type === layerType) {
            return;
        }
    }

    throw new Error(`Expected layer of type ${layerType} but found none`);
}

// Writes an ArcGIS object property directly, bypassing GeoBlazor, so a test can prove that a C# getter
// reads the live JavaScript value rather than a value the C# side already holds.
export function setObjectPropertyValue(methodName, objectId, propertyName, value) {
    let obj = arcGisObjectRefs[objectId];

    if (obj === undefined || obj === null) {
        throw new Error(`Expected object ${objectId} to exist but found ${obj}`);
    }

    obj[propertyName] = value;
}

export function assertObjectHasPropertyWithValue(methodName, objectId, propertyName, expectedValue) {
    let props = propertyName.split('.');
    let obj = arcGisObjectRefs[objectId];
    for (var i = 0; i < props.length; i++) {
        let prop = props[i];
        let candidate;
        if (prop.endsWith(']')) {
            // handle array indexer
            let arrayName = prop.substring(0, prop.indexOf('['));
            let index = parseInt(prop.substring(prop.indexOf('[') + 1, prop.indexOf(']')));
            candidate = obj[arrayName].items[index];
        } else {
            candidate = obj[prop];
        }

        if (candidate === undefined) {
            throw new Error(`Expected ${propertyName} to be ${expectedValue} but found undefined part ${prop}`);
        }
        obj = candidate;
    }

    if (Array.isArray(obj) && Array.isArray(expectedValue)) {
        if (obj.length !== expectedValue.length) {
            throw new Error(`Expected ${propertyName} to be array of length ${expectedValue.length} but found length ${obj.length}`);
        }
        for (let j = 0; j < obj.length; j++) {
            if (obj[j] !== expectedValue[j]) {
                throw new Error(`Expected ${propertyName}[${j}] to be ${expectedValue[j]} but found ${obj[j]}`);
            }
        }
        return;
    }

    // if the item is an object, compare properties
    if (typeof obj === 'object' && typeof expectedValue === 'object') {
        let expectedProps = Object.getOwnPropertyNames(expectedValue);
        for (let k = 0; k < expectedProps.length; k++) {
            let expectedProp = expectedProps[k];
            if (obj[expectedProp] !== expectedValue[expectedProp]) {
                throw new Error(`Expected ${propertyName}.${expectedProp} to be ${expectedValue[expectedProp]} but found ${obj[expectedProp]}`);
            }
        }
        return;
    }

    if (obj !== expectedValue) {
        throw new Error(`Expected ${propertyName} to be ${expectedValue} but found ${obj}`);
    }
}

export function assertObjectHasArcGisLayer(methodName, objectId, propertyName, expectedLayerId) {
    let props = propertyName.split('.');
    let obj = arcGisObjectRefs[objectId];
    for (let i = 0; i < props.length; i++) {
        obj = obj[props[i]];
        if (obj === undefined || obj === null) {
            throw new Error(`Expected ${propertyName} to be an ArcGIS layer but found ${obj}`);
        }
    }

    if (obj.declaredClass !== "esri.layers.GraphicsLayer") {
        throw new Error(`Expected ${propertyName} to be an ArcGIS GraphicsLayer but found ${obj.declaredClass}`);
    }

    if (obj.id !== expectedLayerId) {
        throw new Error(`Expected ${propertyName}.id to be ${expectedLayerId} but found ${obj.id}`);
    }
}

export function testThrow() {
    throw new Error("Test throw");
}

export async function clickOnPopupAction(methodName) {
    let view = getView(methodName);
    let layer = view.map.layers.items[0];
    let featureSet = await layer.queryFeatures();
    await view.openPopup({
        features: [featureSet.features[0]]
    });
    let button = await waitForSelector('[title="Measure Length"]');
    resolveClickTarget(button).click();
}

// A synthetic `element.click()` on a Calcite web component's host never reaches the component: its
// listener is on the real <button> inside the component's shadow root, and a host click does not
// propagate inward. Click the interactive descendant when the element has one.
function resolveClickTarget(element) {
    if (!element.shadowRoot) {
        return element;
    }

    return element.shadowRoot.querySelector('button, [role="button"]') ?? element;
}

// Polls for `selector`, throwing a clear diagnostic instead of hanging the JS interop call forever.
// The search walks the composed tree, not the light DOM: v5 popup action buttons render inside the
// popup web component's shadow root, where `document.querySelector` never looks.
async function waitForSelector(selector, maxAttempts = 200, delayMs = 100, root = document) {
    for (let i = 0; i < maxAttempts; i++) {
        let element = queryComposed(selector, root);
        if (element !== null) {
            return element;
        }
        await new Promise(resolve => setTimeout(resolve, delayMs));
    }

    throw new Error(`Timed out after ${maxAttempts * delayMs}ms waiting for '${selector}' to render.`);
}

// Asserts that a declared PopupWidget's action is laid out, not just present in the DOM. An action can
// exist in the popup component's shadow root and still measure 0x0 when the Calcite action bar that
// holds it never receives a layout pass: the button is there,
// Playwright resolves it, and no real click can land on it.
export async function assertPopupActionIsLaidOut(methodName, actionTitle) {
    let view = getView(methodName);
    let layer = view.map.layers.items[0];
    let featureSet = await layer.queryFeatures();

    if (featureSet.features.length === 0) {
        throw new Error(`Layer '${layer.title || layer.id}' returned no features to open a popup for`);
    }

    let popupElement = queryComposed('arcgis-popup');

    if (!popupElement) {
        throw new Error('No arcgis-popup element found for the declared PopupWidget');
    }

    popupElement.features = [featureSet.features[0]];
    popupElement.open = true;

    let action = await waitForSelector(`[title="${actionTitle}"]`);
    let actionRect = action.getBoundingClientRect();
    let targetRect = resolveClickTarget(action).getBoundingClientRect();

    // The action element exists as soon as the popup renders, and the bar that holds it is laid out a frame
    // or two later, so measure over a bounded window instead of once.
    for (let i = 0; i < 20; i++) {
        if (actionRect.width > 0 && actionRect.height > 0 && targetRect.width > 0 && targetRect.height > 0) {
            break;
        }

        await new Promise(resolve => setTimeout(resolve, 100));
        action = queryComposed(`[title="${actionTitle}"]`) ?? action;
        actionRect = action.getBoundingClientRect();
        targetRect = resolveClickTarget(action).getBoundingClientRect();
    }

    if (actionRect.width <= 0 || actionRect.height <= 0) {
        throw new Error(`Popup action '${actionTitle}' is in the DOM but measures ` +
            `${actionRect.width}x${actionRect.height}. A zero-size action cannot be clicked.`);
    }

    if (targetRect.width <= 0 || targetRect.height <= 0) {
        throw new Error(`Popup action '${actionTitle}' resolves to a click target that measures ` +
            `${targetRect.width}x${targetRect.height}, so no pointer event can reach it.`);
    }
}

function getViewPopupElement(viewId) {
    let mapContainer = document.getElementById(`map-container-${viewId}`);
    let popupElement = mapContainer ? queryComposed('arcgis-popup', mapContainer) : null;

    if (!popupElement) {
        throw new Error(`No arcgis-popup element found for the declared PopupWidget on view '${viewId}'`);
    }

    return popupElement;
}

async function openGraphicPopup(methodName, viewId) {
    let view = getView(methodName);
    let layer = view.map.layers.items[0];
    let graphic = layer.graphics.items[0];

    // A declared PopupWidget is slotted into the map's `popup` slot, so it IS the view's popup and the
    // classic `view.popup` is left disabled. Open the component by hand instead of calling
    // `view.openPopup`, which would open the classic popup that nothing renders into any more.
    let popupElement = getViewPopupElement(viewId);

    popupElement.features = [graphic];
    popupElement.open = true;

    return popupElement;
}

export async function clickOnGraphicPopupAction(methodName, viewId) {
    let popupElement = await openGraphicPopup(methodName, viewId);
    let button = await waitForSelector('[title="Button Click"]', 200, 100, popupElement);
    resolveClickTarget(button).click();
}

// Asserts the action ArcGIS holds carries the id .NET gave it, then clicks it. ArcGIS refuses an action with no
// `id` (`trigger-action:invalid-action: action.id is missing`) and reads an empty id back to .NET, so a missing
// id means no click on that action can ever reach a handler. Read off the popup component's own view model,
// which is the list ArcGIS acts on: the disabled classic `view.popup` holds none of these actions.
export async function clickOnGraphicPopupActionAssertingId(methodName, viewId, actionTitle, actionId) {
    let popupElement = await openGraphicPopup(methodName, viewId);
    let action = null;

    for (let i = 0; i < 100; i++) {
        let actions = popupElement.viewModel?.allActions?.toArray?.() ?? [];
        action = actions.find(a => a.title === actionTitle);

        if (action) {
            break;
        }

        await new Promise(resolve => setTimeout(resolve, 100));
    }

    if (!action) {
        throw new Error(`Popup action '${actionTitle}' never reached ArcGIS`);
    }

    if (action.id !== actionId) {
        throw new Error(`Popup action '${actionTitle}' reached ArcGIS with id '${action.id}' instead of ` +
            `'${actionId}'. ArcGIS rejects an action without an id, so a click on it does nothing.`);
    }

    let button = await waitForSelector(`[title="${actionTitle}"]`, 200, 100, popupElement);
    resolveClickTarget(button).click();
}

// Opens the popup for the first feature of `layerId` and asserts the rendered popup DOM contains
// `expectedText`. Use this to verify PopupTemplate content that is attached to a Layer/Widget
// rather than to a Graphic, since those two paths serialize `content` differently.
export async function assertPopupContentContainsText(methodName, layerId, expectedText) {
    let view = getView(methodName);
    let layer = arcGisObjectRefs[layerId];
    if (!layer) {
        throw new Error(`Layer ${layerId} not found`);
    }

    let features;
    if (typeof layer.queryFeatures === 'function') {
        let featureSet = await layer.queryFeatures();
        features = featureSet.features;
    } else {
        features = layer.graphics?.items ?? [];
    }

    if (features.length === 0) {
        throw new Error(`Layer ${layerId} has no features to open a popup for`);
    }

    await view.openPopup({ features: [features[0]] });

    let root = document.getElementById(methodName) ?? document.body;
    for (let i = 0; i < 100; i++) {
        if (deepTextContent(root).includes(expectedText)) {
            return;
        }
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    throw new Error(`Timed out waiting for popup content containing '${expectedText}'.`);
}

// Concatenates textContent across the light DOM and every nested shadow root under `root`.
export function deepTextContent(root) {
    if (!root) return '';
    let text = root.textContent ?? '';
    for (const element of root.querySelectorAll?.('*') ?? []) {
        if (element.shadowRoot) {
            text += deepTextContent(element.shadowRoot);
        }
    }
    return text;
}

export async function clickOnMap(methodName) {
    let view = getView(methodName);
    let mapContainer = view.container;
    if (mapContainer === null) {
        throw new Error(`Map container for view ${view.id} not found`);
    }

    let rect = mapContainer.getBoundingClientRect();
    let clickEvent = new MouseEvent('click', {
        clientX: rect.left + (rect.width / 2),
        clientY: rect.top + (rect.height / 2),
        bubbles: true,
        cancelable: true
    });

    mapContainer.dispatchEvent(clickEvent);
}

export async function clickOnElementBySelector(methodName, selector) {
    // Search the composed tree, not the light DOM: widget internals (e.g. the Zoom widget's
    // `.arcgis-zoom__zoom-in` button) live inside the widget element's shadow root, where a plain
    // document.querySelector never looks. Same reason assertWidgetExists uses queryComposed.
    // Wait for the element: widget internals (the Zoom widget's buttons, a bookmark list's add button)
    // appear only after the widget finishes loading, and the caller's loop may reach the click first.
    let element = null;
    for (let attempt = 0; attempt < 50 && element === null; attempt++) {
        element = queryComposed(selector);
        if (element === null) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }
    if (element === null) {
        throw new Error(`Element matching selector ${selector} does not exist after 5s. ${describeArcGisElements(methodName)}`);
    }

    let clickTarget = resolveClickTarget(element);
    let rect = clickTarget.getBoundingClientRect();
    let clickEvent = new MouseEvent('click', {
        clientX: rect.left + (rect.width / 2),
        clientY: rect.top + (rect.height / 2),
        bubbles: true,
        composed: true
    });
    clickTarget.dispatchEvent(clickEvent);
}

// Presses and releases a key on the view, the way a user navigates with the keyboard: arrows pan while held, and plus
// and minus zoom one level. The events go to the view's own surface, a child of its container, so they reach the
// ArcGIS input handling wherever it listens and bubble to the container from there.
export async function pressKeyOnMap(methodName, key, holdInMilliseconds) {
    const view = getView(methodName);
    const target = view?.surface ?? view?.container;

    if (!target) {
        throw new Error(`No view surface is registered for ${methodName}`);
    }

    target.focus?.();
    const init = {key, code: key, bubbles: true, cancelable: true, composed: true};
    target.dispatchEvent(new KeyboardEvent('keydown', init));
    await new Promise(resolve => setTimeout(resolve, holdInMilliseconds));
    target.dispatchEvent(new KeyboardEvent('keyup', init));
}

export async function doubleClickOnMap(methodName) {
    let view = getView(methodName);
    let mapContainer = view.container;
    if (mapContainer === null) {
        throw new Error(`Map container for view ${view.id} not found`);
    }

    let rect = mapContainer.getBoundingClientRect();
    let clickEvent = new MouseEvent('dblclick', {
        clientX: rect.left + (rect.width / 2),
        clientY: rect.top + (rect.height / 2),
        bubbles: true,
        cancelable: true
    });

    mapContainer.dispatchEvent(clickEvent);
}


export async function dragMap(methodName, durationInMilliseconds) {
    const view = getView(methodName);
    const mapContainer = view.container;
    if (!mapContainer) throw new Error(`Map container for view ${view.id} not found`);

    // If the map uses a canvas or specific interaction node, target it instead:
    const target =
        mapContainer.querySelector('canvas, [data-interaction-layer], .mapboxgl-canvas') || mapContainer;

    const rect = target.getBoundingClientRect();
    const startX = rect.left + rect.width / 6;
    const startY = rect.top + rect.height / 6;
    const endX = rect.left + rect.width * (5 / 6);
    const endY = rect.top + rect.height * (5 / 6);

    // Use PointerEvent and include button/buttons
    const pointerId = 1;

    const pd = new PointerEvent('pointerdown', {
        pointerId,
        pointerType: 'mouse',
        clientX: startX,
        clientY: startY,
        button: 0,        // left button pressed
        buttons: 1,       // indicates left button is down
        bubbles: true,
        cancelable: true
    });
    target.dispatchEvent(pd);

    // Try to emulate pointer capture (some libraries call this internally)
    if (typeof target.setPointerCapture === 'function') {
        try {
            target.setPointerCapture(pointerId);
        } catch {
        }
    }

    const steps = Math.max(1, Math.floor(durationInMilliseconds / 16)); // ~60fps
    for (let i = 1; i <= steps; i++) {
        await new Promise(r => setTimeout(r, durationInMilliseconds / steps));
        const t = i / steps;
        const pm = new PointerEvent('pointermove', {
            pointerId,
            pointerType: 'mouse',
            clientX: startX + t * (endX - startX),
            clientY: startY + t * (endY - startY),
            buttons: 1,       // keep left button held
            bubbles: true,
            cancelable: true
        });
        target.dispatchEvent(pm);
    }

    const pu = new PointerEvent('pointerup', {
        pointerId,
        pointerType: 'mouse',
        clientX: endX,
        clientY: endY,
        button: 0,
        buttons: 0,
        bubbles: true,
        cancelable: true
    });
    target.dispatchEvent(pu);

    // Optional: release capture
    if (typeof target.releasePointerCapture === 'function') {
        try {
            target.releasePointerCapture(pointerId);
        } catch {
        }
    }
}


export async function triggerSearchHandlers() {
    // v5: the <arcgis-search> element is an empty placeholder; the widget UI (including the
    // native search <input type="search">) renders in the view's UI corner, not inside the
    // element or its shadow root. The legacy .esri-search__* classes no longer exist. Search
    // the whole document, piercing shadow roots.
    const deepQuery = (root, selector, depth = 0) => {
        if (!root || depth > 12) return null;
        const hit = root.querySelector?.(selector);
        if (hit) return hit;
        if (root.shadowRoot) {
            const r = deepQuery(root.shadowRoot, selector, depth + 1);
            if (r) return r;
        }
        for (const el of root.querySelectorAll?.('*') ?? []) {
            if (el.shadowRoot) {
                const r = deepQuery(el.shadowRoot, selector, depth + 1);
                if (r) return r;
            }
        }
        return null;
    };
    if (!document.querySelector('arcgis-search')) {
        throw new Error('arcgis-search web component not found');
    }
    let searchInput = null;
    for (let i = 0; i < 50 && !searchInput; i++) {
        searchInput = deepQuery(document.body, 'input[type="search"]')
            ?? deepQuery(document.body, 'input[placeholder="Find address or place"]');
        if (!searchInput) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }
    if (!searchInput) {
        throw new Error('Search input not found');
    }
    const type = value => {
        searchInput.focus();
        searchInput.value = value;
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        searchInput.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: value.slice(-1) }));
    };
    type('testFromJavascript');
    await new Promise(resolve => setTimeout(resolve, 200));
    type('testFromJavascript1');
}

export function assertWidgetPosition(methodName, widgetId, position) {
    let view = getView(methodName);
    let widget = arcGisObjectRefs[widgetId];

    // v5: ArcGIS map-component widgets (<arcgis-*>) are positioned via a `slot` attribute on
    // the arcgis-map/arcgis-scene, not registered in view.ui.getComponents(). Check the slot.
    if (widget instanceof HTMLElement && widget.tagName.toLowerCase().startsWith('arcgis-')) {
        let parent = widget.parentElement;
        let onMap = parent && ['arcgis-map', 'arcgis-scene'].includes(parent.tagName.toLowerCase());
        if (!onMap) {
            throw new Error(`Expected widget ${widgetId} to be positioned in the map view, but its parent was <${parent ? parent.tagName.toLowerCase() : 'none'}>.`);
        }
        if (widget.getAttribute('slot') !== position) {
            throw new Error(`Expected widget ${widgetId} to be in position ${position}, but slot was ${widget.getAttribute('slot')}.`);
        }
        return;
    }

    let viewComponents = view.ui.getComponents();
    if (!viewComponents.includes(widget)) {
        throw new Error(`Expected widget ${widgetId} to be in view container, but was not found.`);
    }

    let parentDiv = widget.container.parentElement;

    if (!parentDiv.className.includes(position)) {
        throw new Error(`Expected widget ${widgetId} to be in position ${position}, but parent div className was ${parentDiv.className}.`);
    }
}

export function scrollToTestClass(id) {
    const element = document.getElementById(id);
    if (element instanceof HTMLElement) {
        element.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest"
        });
    }
}

export function elementExists(methodName, id) {
    let element = document.getElementById(id);
    if (element === null) {
        throw new Error(`Element with id ${id} does not exist`);
    }
}

export function getView(methodName) {
    const testDiv = document.getElementById(methodName);
    const mapContainer = testDiv.getElementsByClassName('map-container')[0];
    const viewId = mapContainer.id.replace('map-container-', '');
    return arcGisObjectRefs[viewId];
}

// Reads a property off the view's own map, rather than off GeoBlazor's object graph, so a test can tell whether a
// value set by markup reached the ArcGIS view when it was built. buildView decides which map properties travel with
// the map at construction, so this is where a dropped payload property shows up.
export function assertViewMapProperty(methodName, propertyName, expectedValue) {
    const actual = viewMapProperty(methodName, propertyName);

    if (actual !== expectedValue) {
        throw new Error(`The view's map.${propertyName} is ${String(actual)}, not ${String(expectedValue)}. ` +
            `A value set by markup never reached the JavaScript view at its initial build.`);
    }
}

// The same check for a property whose value is an object carrying a color, such as a map background. ArcGIS
// normalizes a color to whichever form it prefers, so the comparison accepts the hex, the rgb/rgba component list,
// and a Color instance's own toHex.
export function assertViewMapColorProperty(methodName, propertyName, expectedHex) {
    const value = viewMapProperty(methodName, propertyName);
    const color = value?.color ?? value;
    const text = (typeof color?.toHex === 'function' ? color.toHex() : String(color?.hexOrNameValue ?? color ?? ''))
        .toLowerCase()
        .replace(/[\s#]/g, '');
    const hex = expectedHex.toLowerCase().replace(/[\s#]/g, '');
    const components = [0, 2, 4].map(index => parseInt(hex.slice(index, index + 2), 16));

    if (!text.includes(hex) && !text.startsWith(components.join(','))) {
        throw new Error(`The view's map.${propertyName} carries ${String(text)}, not ${expectedHex}. ` +
            `A value set by markup never reached the JavaScript view at its initial build.`);
    }
}

function viewMapProperty(methodName, propertyName) {
    const view = getView(methodName);

    if (!view) {
        throw new Error(`No view is registered for ${methodName}`);
    }

    const actual = view.map?.[propertyName];

    if (actual === undefined || actual === null) {
        throw new Error(`The view's map.${propertyName} is ${String(actual)}. ` +
            `A value set by markup never reached the JavaScript view at its initial build.`);
    }

    return actual;
}

// Reads a property off the live ArcGIS view itself, which is the object a view-level property has to reach at the
// initial build. Nothing in the test calls a setter first, so a value found here came from the build.
export function assertViewProperty(methodName, propertyName, expectedValue) {
    const actual = viewProperty(methodName, propertyName);

    if (actual !== expectedValue) {
        throw new Error(`The view's ${propertyName} is ${String(actual)}, not ${String(expectedValue)}. ` +
            `A value set by markup never reached the JavaScript view at its initial build.`);
    }
}

// The same check for a view-level property whose value is an object, such as the view padding. ArcGIS builds the
// object from the payload, so the assertion reads one of its members rather than comparing object identity.
export function assertViewNestedProperty(methodName, propertyName, memberName, expectedValue) {
    const container = viewProperty(methodName, propertyName);
    const actual = container?.[memberName];

    if (actual !== expectedValue) {
        throw new Error(`The view's ${propertyName}.${memberName} is ${String(actual)}, not ${String(expectedValue)}. ` +
            `A value set by markup never reached the JavaScript view at its initial build.`);
    }
}

// The same check for a numeric view property, read through a dotted path such as `center.latitude`. ArcGIS derives
// some of these rather than storing what was set (zoom from scale, center from the extent), so the comparison takes
// a tolerance. This is the check a test uses after a page changes a bound view parameter: the property has to move
// again on the second change, not only the first.
export function assertViewNumberProperty(methodName, propertyPath, expectedValue, tolerance) {
    const view = getView(methodName);

    if (!view) {
        throw new Error(`No view is registered for ${methodName}`);
    }

    const actual = propertyPath.split('.').reduce((value, key) => value?.[key], view);

    // `NaN` is a number, and a tolerance test against it is false, so an invalid coordinate would otherwise pass.
    if (typeof actual !== 'number' || !Number.isFinite(actual) || Math.abs(actual - expectedValue) > tolerance) {
        throw new Error(`The view's ${propertyPath} is ${String(actual)}, not ${String(expectedValue)}. ` +
            `A change to a bound view parameter never reached the JavaScript view.`);
    }
}

export function assertViewExists(methodName) {
    const view = getView(methodName);

    if (!view) {
        throw new Error(`No view is registered for ${methodName}`);
    }

    if (view.destroyed) {
        throw new Error(`The view registered for ${methodName} was destroyed during the initial build.`);
    }
}

function viewProperty(methodName, propertyName) {
    const view = getView(methodName);

    if (!view) {
        throw new Error(`No view is registered for ${methodName}`);
    }

    const actual = view[propertyName];

    if (actual === undefined || actual === null) {
        throw new Error(`The view's ${propertyName} is ${String(actual)}. ` +
            `A value set by markup never reached the JavaScript view at its initial build.`);
    }

    return actual;
}

export function assertImageExists(methodName, elementId) {
    let element = document.getElementById(elementId);
    if (element === null) {
        throw new Error(`Element with id ${elementId} does not exist`);
    }
    if (element.tagName !== 'IMG') {
        throw new Error(`Element with id ${elementId} is not an image`);
    }
}

export function assertBasemapHasStyle(methodName, style) {
    let view = getView(methodName);
    if (view.map.basemap.style.id !== style) {
        throw new Error("Basemap does not have expected style");
    }
}

export function assertBasemapHasPortalItemId(methodName, portalItemId) {
    let view = getView(methodName);
    if (view.map.basemap.portalItem.id !== portalItemId) {
        throw new Error("Basemap does not have expected portalItemId");
    }
}

export function assertApiKeyAdded(methodName) {
    if (esriConfig.apiKey === undefined || esriConfig.apiKey === null) {
        throw new Error("API key not added");
    }
}

// Maps legacy ArcGIS widget declaredClass strings to their V5 Lit-based
// arcgis-* web-component element tag names, for backward-compatible lookups.
const widgetClassToWebComponentTag = {
    "esri.widgets.Print": "arcgis-print"
};

export function waitForWidgetToLoad(methodName, widgetClass) {
    return new Promise((resolve, reject) => {
        let view = getView(methodName);
        // Cap total polling so a genuine miss fails fast instead of hanging
        // until the Playwright timeout (e.g. 100 attempts * 100ms = 10s).
        let attempts = 0;
        const maxAttempts = 100;
        let interval = setInterval(() => {
            attempts++;

            // Legacy path: widget exposed via view.ui with a declaredClass.
            let widget = view.ui._components.find(c => c.widget?.declaredClass === widgetClass);
            if (widget) {
                let innerHTML = widget.node.innerHTML;
                if (innerHTML.includes("__loader")) {
                    return;
                }
                clearInterval(interval);
                widget.widget.when(() => {
                    resolve(widget.widget);
                });
                return;
            }

            // Fallback path: V5 Lit-based arcgis-* web component element.
            let tag = widgetClassToWebComponentTag[widgetClass];
            if (tag) {
                let el = queryComposed(tag);
                if (el) {
                    clearInterval(interval);
                    if (typeof el.componentOnReady === "function") {
                        el.componentOnReady().then(() => resolve(el)).catch(() => resolve(el));
                    } else {
                        resolve(el);
                    }
                    return;
                }
            }

            if (attempts >= maxAttempts) {
                clearInterval(interval);
                reject(new Error(`waitForWidgetToLoad: widget '${widgetClass}' not found after ${maxAttempts} attempts`));
            }
        }, 100);
    });
}

export function saveSettings(settings) {
    sessionStorage.setItem('testSettings', JSON.stringify(settings));
}

export function loadSettings() {
    let settings = sessionStorage.getItem('testSettings');
    if (settings) {
        return JSON.parse(settings);
    }
    return null;
}

export async function saveTestResultsStream(resultsStream) {
    // read the stream and save the results in session storage
    let json = await parseDotNetStream(resultsStream);
    sessionStorage.setItem('testResults', json);
}

export function getCachedResultsStream() {
    let json = sessionStorage.getItem('testResults');
    if (json) {
        return buildEncodedJson(json);
    }
    return buildEncodedJson('null');
}

async function parseDotNetStream(streamRef) {
    let arrayBuffer = await streamRef.arrayBuffer();
    let uint8 = new Uint8Array(arrayBuffer);

    let decoder = new TextDecoder();
    return decoder.decode(uint8);
}

function buildEncodedJson(json, replaceEmptyStrings = false) {
    if (!json) {
        json = 'null';
    }
    else if (replaceEmptyStrings && json === '') {
        json = 'empty-string';
    } else if (json[0] === '"') {
        // if the json is a string, remove the quotes so that it doesn't get double encoded when we encode it as a stream reference
        json = json.substring(1, json.length - 1);
    }
    let encoder = new TextEncoder();
    return encoder.encode(json);
}

export function assertGeoBlazorErrorMessageShown(methodName, errorMessage) {
    let view = getView(methodName);
    let errorDiv = view.container.parentElement.querySelector('.geoblazor-validation-message');
    if (errorDiv === null) {
        throw new Error("No error message shown");
    }

    let visibility = errorDiv.style.visibility;

    if (visibility !== '' && visibility !== 'visible') {
        throw new Error("Error message not visible");
    }
    if (errorMessage && !errorDiv.innerText.includes(errorMessage)) {
        throw new Error(`Expected error message to contain ${errorMessage} but was ${errorDiv.innerText}`);
    }
}

export function isValidElementRef(methodName, elementRef) {
    if (!(elementRef instanceof HTMLElement)) {
        throw new Error("ElementRef is not an HTMLElement");
    }
}