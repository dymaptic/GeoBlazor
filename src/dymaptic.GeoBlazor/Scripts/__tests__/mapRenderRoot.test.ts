import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';
import {
    createOneShotRelease,
    isExtentNotificationSuppressed,
    suppressExtentNotifications
} from '../extentSuppression.ts';

// Run the real render orchestration with lightweight SDK doubles; ArcGIS requires a browser at import time.
const source: string = readFileSync(new URL('../arcGisJsInterop.ts', import.meta.url), 'utf8');
const buildSource: string = source.slice(source.indexOf('export async function buildArcGisMapView('),
    source.indexOf('// GeoBlazor always builds its own Map'));
// buildArcGisMapView builds the map's ground through a module-level helper that sits further down the same file,
// outside the slice above, so the slice alone leaves it undefined in the sandbox. Take the real helper rather than
// reimplementing it here: it is what turns an object ground into real ArcGIS layers.
const groundSource: string = source.slice(source.indexOf('async function buildJsMapGround('))
    .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
// The map the view uses is built by the Map builder, which sits further down the file for the same reason: the
// initial build hands it the component's own payload so that map properties reach the view.
const mapSource: string = source.slice(source.indexOf('async function buildViewMapWithProperties('),
    source.indexOf('async function setupView('))
    .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);

function renderHarness(scene: boolean = true): any {
    class Map {
        options: any;
        constructor(options: any) { this.options = options; }
    }
    class WebMap extends Map {}
    class MapView {
        ui: any = {view: {}};
        container: object = {};
    }
    class SceneView extends MapView {}
    class ArcgisMap {
        // The page's element is in the document; a test removes it by clearing this.
        isConnected: boolean = true;
        view: MapView = new MapView();
        map: any;
        ready: boolean = true;
    }
    class ArcgisScene {
        // The page's element is in the document; a test removes it by clearing this.
        isConnected: boolean = true;
        view: SceneView = new SceneView();
        map: any;
        ready: boolean = true;
    }
    class ViewWrapper {
        view: any;
        geoBlazorId: string | null = null;
        viewId: string | null = null;
        constructor(view: any) { this.view = view; }
        // The generated view wrappers carry updateComponent, which applies a payload to the live view through the
        // same property list their builder uses. The double records what reaches it.
        async updateComponent(payload: any): Promise<void> { updated.push(payload); }
    }
    const element: any = scene ? new ArcgisScene() : new ArcgisMap();
    const selectors: string[] = [];
    const calls: any[][] = [];
    const groundCalls: any[][] = [];
    // Every call the view build makes to the generated core-map applier, so a test can prove the component's own
    // properties reach the map buildView constructs instead of arriving on a prebuilt object.
    const applied: any[][] = [];
    // Every payload the view build hands to the wrapper's generated updateComponent, so a test can prove a view-level
    // property reaches the live view instead of only the payload.
    const updated: any[] = [];
    const timers: any[][] = [];
    const context: any = {
        Map, WebMap, MapView, SceneView, ArcgisMap, ArcgisScene,
        MapViewWrapper: ViewWrapper, SceneViewWrapper: ViewWrapper,
        // The build suppresses its own view's extent reports through the real per-view module, which has no ArcGIS
        // import, and schedules the release from a deadline. The deadline is recorded rather than run, so a test
        // never waits on it.
        createOneShotRelease, suppressExtentNotifications, buildSuppressionReleases: new WeakMap(),
        buildSuppressionLifetimeMilliseconds: 10_000,
        setTimeout: (callback: () => void, milliseconds: number): void => { timers.push([callback, milliseconds]); },
        blazorServer: false,
        eventRateLimitInMilliseconds: 0, GraphicCollectionSerializationRecord: {},
        esriConfig: {log: {interceptors: []}}, arcGisObjectRefs: {}, dotNetRefs: {},
        modules: {
            './map': {
                // The generated applier is the one routine the wrapper's builder and this render path share.
                applyCoreMapProperties: async (map: any, payload: any, layerId: any, viewId: any): Promise<void> => {
                    applied.push([map, payload, layerId, viewId]);
                    Object.assign(map, payload);
                }
            },
            './ground': {
                buildJsGround: async (...args: any[]): Promise<any> => {
                    groundCalls.push(args);
                    return {built: args[0]};
                }
            }
        },
        document: {querySelector(selector: string): any { selectors.push(selector); return element; }},
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        logUncaughtError: (): void => {}, checkConnectivity: (): void => {},
        // #177's build seeds the declared-parameter baseline for the view it just made. The baseline itself is
        // covered by declaredViewParameters.test.ts against the real module; here it only has to exist so the
        // sandboxed build does not throw ReferenceError before reaching what these tests assert.
        rememberDeclaredViewParameters: (): void => {},
        preserveLayersAcrossMapSwap: (): void => {}, setEventListeners: async (): Promise<void> => {},
        // The real helper also destroys a superseded part; these tests only need the map to receive its ground.
        replaceMapPart: (component: any, property: string, replacement: any): void => {
            component[property] = replacement;
        },
        setViewEvents: async (...args: any[]): Promise<void> => { calls.push(['events', ...args]); },
        setupView: async (...args: any[]): Promise<void> => { calls.push(['setup', ...args]); },
        addArcGisLayer: async (...args: any[]): Promise<void> => { calls.push(['layer', ...args]); },
        addGraphic: async (...args: any[]): Promise<void> => { calls.push(['graphic', ...args]); },
        addWidget: async (...args: any[]): Promise<void> => { calls.push(['widget', ...args]); },
        resetMapComponent: (...args: any[]): void => { calls.push(['reset', ...args]); },
        // The build first loads the element modules of the widgets the markup already rendered; the
        // sandbox has no custom elements, so there is nothing to load.
        loadRenderedMapComponentElements: async (): Promise<void> => {},
        unwindMapComponentRegistrations: (...args: any[]): void => { calls.push(['unwind', ...args]); }
    };
    // Every top-level export has to go: the sandbox is a bare script, and stripping only the first `export `
    // leaves later exported declarations as a SyntaxError at parse time.
    runInNewContext(stripTypeScriptTypes(`${buildSource}\n${groundSource}\n${mapSource}`.replace(/^export /gm, '')), context);
    return {context, element, selectors, calls, groundCalls, applied, updated, timers};
}

it('renders a plain Scene without a generated map class discriminator and supplies default ground', async () => {
    const {context, element}: any = renderHarness();
    const root: any = {id: 'map-id', map: {id: 'map-id'}, widgets: [], dotNetComponentReference: {}};

    await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene');

    assert.equal(element.map.options.ground, 'world-elevation');
});

it('suppresses its own view while building and releases it from the deadline', async () => {
    const {context, element, timers}: any = renderHarness();
    const root: any = {id: 'map-id', map: {id: 'map-id'}, widgets: [], dotNetComponentReference: {}};

    await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene');

    // The build's own settling reports, including a scene's zoom applied after viewOnReady, are dropped for this view.
    assert.equal(isExtentNotificationSuppressed(element.view), true);
    assert.equal(timers.length, 1);

    // A view that never settles is released by the deadline, and the release is one-shot.
    timers[0][0]();
    context.buildSuppressionReleases.get(element.view)();
    assert.equal(isExtentNotificationSuppressed(element.view), false);
});

it('builds an object ground through buildJsGround so ArcGIS receives real layers', async () => {
    // A ground travels as a plain .NET object, and ArcGIS does not autocast the layers inside it, so a bare
    // `new Map({ ground })` handed it objects with no `load` method.
    const {context, element, groundCalls}: any = renderHarness();
    const ground: object = {layers: [{id: 'elevation-1'}]};
    const root: any = {id: 'map-id', map: {id: 'map-id', ground}, widgets: [], dotNetComponentReference: {}};

    await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene');

    assert.deepEqual(groundCalls, [[ground, null, 'view-id']]);
    assert.deepEqual(element.map.options.ground, {built: ground});
});

it('keeps the map registration separate from the view and passes view context to children', async () => {
    const {context, element, selectors, calls}: any = renderHarness();
    const root: any = {
        id: 'map-id', map: {id: 'map-id', layers: [{}]}, widgets: [{type: 'popup'}, {type: 'zoom'}],
        graphics: [{}], dotNetComponentReference: {}, ground: 'custom-ground'
    };

    const wrapper: any = await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene');

    assert.deepEqual(selectors, ['#map-container-view-id']);
    assert.equal(context.arcGisObjectRefs['map-id'], element.map);
    assert.equal(context.arcGisObjectRefs['view-id'], element.view);
    assert.equal(context.dotNetRefs['view-id'], root.dotNetComponentReference);
    assert.equal(context.dotNetRefs['map-id'], undefined);
    assert.equal(wrapper.geoBlazorId, 'view-id');
    assert.equal(element.map.options.ground, 'custom-ground');
    assert.equal(context.esriConfig.log.interceptors[0].name, 'mapViewInterceptor_view_id');
    assert.equal(calls.find((call: any[]) => call[0] === 'events')[4], 'view-id');
    assert.equal(calls.find((call: any[]) => call[0] === 'setup')[3], 'view-id');
    assert.deepEqual(calls.find((call: any[]) => call[0] === 'layer').slice(2), ['map-id', 'view-id']);
    assert.equal(calls.find((call: any[]) => call[0] === 'graphic')[2], 'view-id');
    assert.ok(calls.filter((call: any[]) => call[0] === 'widget').every((call: any[]) => call[2] === 'view-id'));
});

it('builds a top-level Map from its own members, with its widgets under rootWidgets', async () => {
    const {context, element, calls, applied}: any = renderHarness(false);
    const root: any = {
        id: 'map-id', map: null, layers: [{}], ground: 'root-ground', arcGISDefaultBasemap: 'streets',
        rootWidgets: [{type: 'popup'}, {type: 'zoom'}], dotNetComponentReference: {}
    };

    await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'map');

    // The core map is constructed here, not handed in by the component's wrapper, and the component's own
    // properties reach it through the one generated routine the wrapper also uses.
    assert.equal(applied.length, 1, 'the payload must be applied through the generated routine exactly once');
    assert.equal(applied[0][0], element.map, 'the routine must receive the map the view ended up on');
    assert.equal(applied[0][2], null, 'no layer id: layers arrive one at a time in step 9');
    assert.equal(applied[0][3], null, 'no view id: the view is not registered under its id yet');

    for (const owned of ['basemap', 'ground', 'layers', 'analyses']) {
        assert.equal(owned in applied[0][1], false,
            `${owned} belongs to the render path, so it must be stripped before the routine sees the payload`);
    }

    assert.equal(element.map.ground, 'root-ground');
    assert.equal(element.map.basemap, 'streets');
    assert.equal(context.arcGisObjectRefs['map-id'], element.map);
    assert.equal(context.arcGisObjectRefs['view-id'], element.view);
    assert.deepEqual(calls.find((call: any[]) => call[0] === 'layer').slice(2), ['map-id', 'view-id']);
    assert.deepEqual(calls.filter((call: any[]) => call[0] === 'widget').map((call: any[]) => call[1].type),
        ['popup', 'zoom']);
});

it('applies the view-level payload to the live view through the generated updater', async () => {
    const {context, updated}: any = renderHarness(false);
    const root: any = {
        id: 'map-id', map: null, rootWidgets: [], padding: {top: 60}, attributionMode: 'manual',
        center: {latitude: 40, longitude: -100}, zoom: 4, graphics: [{}], popup: {type: 'popup'},
        dotNetComponentReference: {}
    };

    await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'map');

    // A view-level property has to reach the live view at the initial build, and the generated updater is what knows
    // every property the payload carries, so it is the only place the set is allowed to live.
    assert.equal(updated.length, 1, 'the view payload must pass through the generated updater exactly once');
    assert.deepEqual(updated[0].padding, {top: 60});
    assert.equal(updated[0].attributionMode, 'manual');

    // The members the render path applies itself, in an order the updater does not know about, stay out.
    for (const owned of ['center', 'zoom', 'graphics', 'popup']) {
        assert.equal(owned in updated[0], false,
            `${owned} belongs to the render path, so it must be stripped before the updater sees the payload`);
    }
});

it('prefers the widgets and map a legacy view serializes over the root fallbacks', async () => {
    const {context, element, calls}: any = renderHarness(false);
    const root: any = {
        id: 'legacy-view-id', map: {id: 'map-id', ground: 'map-ground'}, ground: 'ignored',
        widgets: [{type: 'zoom'}], rootWidgets: [{type: 'ignored'}], dotNetComponentReference: {}
    };

    await context.buildArcGisMapView(new AbortController().signal, root, 'legacy-view-id', 'map');

    assert.equal(element.map.ground, 'map-ground');
    assert.deepEqual(calls.filter((call: any[]) => call[0] === 'widget').map((call: any[]) => call[1].type), ['zoom']);
});

it('preserves a legacy MapView map and its ground without adding scene defaults', async () => {
    const {context, element}: any = renderHarness(false);
    const root: any = {
        id: 'legacy-view-id', map: {id: 'map-id', ground: 'map-ground', arcGISDefaultBasemap: 'streets'},
        widgets: [], dotNetComponentReference: {}, rotation: 20
    };

    await context.buildArcGisMapView(new AbortController().signal, root, 'legacy-view-id', 'map');

    assert.equal(element.map.ground, 'map-ground');
    assert.equal(element.map.basemap, 'streets');
    assert.equal(element.rotation, 20);
    assert.equal(context.arcGisObjectRefs['map-id'], element.map);
    assert.equal(context.arcGisObjectRefs['legacy-view-id'], element.view);
});

it('preserves scene defaults for a legacy SceneView containing a plain Map', async () => {
    const {context, element}: any = renderHarness();
    const root: any = {id: 'legacy-view-id', map: {id: 'map-id'}, widgets: [], dotNetComponentReference: {}};

    await context.buildArcGisMapView(new AbortController().signal, root, 'legacy-view-id', 'map');

    assert.equal(element.map.options.ground, 'world-elevation');
});

for (const mapType of ['webmap', 'unexpected']) {
    it(`constructs a map for a legacy SceneView with map type ${mapType}`, async () => {
        const {context, element}: any = renderHarness();
        const root: any = {
            id: 'legacy-view-id', map: {id: 'map-id', arcGISDefaultBasemap: 'streets'},
            widgets: [], dotNetComponentReference: {}
        };

        await context.buildArcGisMapView(new AbortController().signal, root, 'legacy-view-id', mapType);

        assert.ok(element.map instanceof context.Map);
        assert.equal(element.map.options.ground, 'world-elevation');
        assert.equal(element.map.options.basemap, 'streets');
        assert.equal(context.arcGisObjectRefs['map-id'], element.map);
        assert.equal(context.arcGisObjectRefs['legacy-view-id'], element.view);
    });
}

it('passes the build id to setupView and on to OnJsViewInitialized', async () => {
    const {context, calls}: any = renderHarness();
    const root: any = {id: 'map-id', map: {id: 'map-id'}, widgets: [], dotNetComponentReference: {}};

    await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene', 17);

    const setup = calls.find((call: any[]) => call[0] === 'setup');
    assert.equal(setup[12], 17);

    const setupSource: string = source.slice(source.indexOf('async function setupView('),
        source.indexOf('export function registerGeoBlazorObject'));
    const invoked: any[][] = [];
    Object.assign(context, {
        sanitize: (value: any): any => value,
        waitForRender: (): void => {},
        setHighlights: async (): Promise<void> => {},
        buildJsExtent: (value: any): any => value,
        Point: class {},
        resetCenterToSpatialReference: async (point: any): Promise<any> => point
    });
    runInNewContext(stripTypeScriptTypes(setupSource.replace(/^export /gm, '')), context);
    const dotNetRef = {
        invokeMethodAsync: async (...args: any[]): Promise<void> => { invoked.push(args); }
    };

    await context.setupView(new AbortController().signal, {}, 'view-id', dotNetRef,
        null, null, null, null, null, null, null, 17);

    assert.deepEqual(invoked, [['OnJsViewInitialized', 17, false]]);
});

it('waits for .NET to re-arm the deadline and forwards the build id when the invalid-view retry starts', async () => {
    const {context, element, calls}: any = renderHarness();
    let acceptRetry: (value: boolean) => void = () => {};
    const retryAcknowledged = new Promise<boolean>((resolve) => { acceptRetry = resolve; });
    const root: any = {
        id: 'map-id', map: {id: 'map-id'}, widgets: [],
        dotNetComponentReference: {
            invokeMethodAsync: async (...args: any[]): Promise<boolean> => {
                calls.push(['callback', ...args]);
                return await retryAcknowledged;
            }
        }
    };
    element.view.ui.view = null;
    context.resetMapComponent = (id: string): void => {
        calls.push(['reset', id]);
        element.view.ui.view = {};
    };

    const build = context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene', 42);
    while (!calls.some((call: any[]) => call[0] === 'callback')) {
        await new Promise((resolve) => setImmediate(resolve));
    }

    assert.deepEqual(calls.filter((call: any[]) => call[0] === 'callback'),
        [['callback', 'OnJsViewInitialized', 42, true]]);
    assert.equal(calls.some((call: any[]) => call[0] === 'reset'), false,
        'the retry must not replace the element before .NET acknowledges it');
    assert.equal(calls.filter((call: any[]) => call[0] === 'setup').length, 1,
        'the retry must not start before .NET acknowledges it');

    acceptRetry(true);
    await build;

    assert.ok(calls.some((call: any[]) => call[0] === 'reset' && call[1] === 'view-id'));
    const setups = calls.filter((call: any[]) => call[0] === 'setup');
    assert.equal(setups.length, 2);
    assert.equal(setups[1][12], 42);
});

it('abandons the retry when .NET declines the stale build id', async () => {
    const {context, element, calls}: any = renderHarness();
    const root: any = {
        id: 'map-id', map: {id: 'map-id'}, widgets: [],
        dotNetComponentReference: {
            invokeMethodAsync: async (...args: any[]): Promise<boolean> => {
                calls.push(['callback', ...args]);
                return false;
            }
        }
    };
    element.view.ui.view = null;
    context.resetMapComponent = (id: string): void => {
        calls.push(['reset', id]);
        element.view.ui.view = {};
    };

    const result: any = await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene', 42);

    assert.equal(result, null);
    assert.equal(calls.some((call: any[]) => call[0] === 'reset'), false,
        'a declined retry must leave the DOM alone');
    assert.equal(calls.filter((call: any[]) => call[0] === 'setup').length, 1,
        'a declined retry must not start a second build');
    assert.ok(calls.some((call: any[]) => call[0] === 'unwind' && call[1] === 'view-id'));
});

it('unwinds an aborted build using the view id', async () => {
    const {context, calls}: any = renderHarness();
    const controller: AbortController = new AbortController();
    controller.abort();
    const root: any = {id: 'map-id', map: {id: 'map-id'}, dotNetComponentReference: {}};

    const result: any = await context.buildArcGisMapView(controller.signal, root, 'view-id', 'scene');

    assert.equal(result, null);
    assert.equal(calls[0][0], 'unwind');
    assert.equal(calls[0][1], 'view-id');
});

it('unwinds a build aborted while its last widget loads', async () => {
    const {context, calls}: any = renderHarness();
    const controller: AbortController = new AbortController();
    // The widget's element module is lazy, so a refresh can abort the build during this wait.
    context.addWidget = async (): Promise<void> => { controller.abort(); };
    const root: any = {
        id: 'map-id', map: {id: 'map-id'}, widgets: [{id: 'search-id', type: 'search'}], dotNetComponentReference: {}
    };

    const result: any = await context.buildArcGisMapView(controller.signal, root, 'view-id', 'scene');

    assert.equal(result, null);
    assert.ok(calls.some(call => call[0] === 'unwind' && call[1] === 'view-id'));
});

it('abandons a build whose element the page removed before the map is assigned', async () => {
    const {context, element, calls}: any = renderHarness();
    // Leaving the page removes the element while the build awaits; Lumina destroys it a second later, after which
    // assigning its map throws "setting 'A'" out of the build.
    element.isConnected = false;
    const root: any = {id: 'map-id', map: {id: 'map-id'}, widgets: [], dotNetComponentReference: {}};

    const result: any = await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene');

    assert.equal(result, null);
    assert.equal(element.map, undefined, 'a removed element must not be given a map');
    assert.ok(calls.some((call: any[]) => call[0] === 'unwind' && call[1] === 'view-id'));
    assert.ok(!calls.some((call: any[]) => call[0] === 'reset'), 'a removed element must not be rebuilt');
});

it('abandons a build without a UI view when its element was removed, instead of resetting it', async () => {
    const {context, element, calls}: any = renderHarness();
    element.view.ui = {};
    // The element leaves the page once the build has assigned the map: the view it reports never gets a UI view.
    let connectedReads = 0;
    Object.defineProperty(element, 'isConnected', {get: (): boolean => ++connectedReads < 2});
    const root: any = {id: 'map-id', map: {id: 'map-id'}, widgets: [], dotNetComponentReference: {}};

    const result: any = await context.buildArcGisMapView(new AbortController().signal, root, 'view-id', 'scene');

    assert.equal(result, null);
    assert.ok(calls.some((call: any[]) => call[0] === 'unwind' && call[1] === 'view-id'));
    assert.ok(!calls.some((call: any[]) => call[0] === 'reset'), 'a removed element must not be rebuilt');
});

it('unwinds the view-registration checkpoint when the component never built a view', async () => {
    const {context, element}: any = renderHarness();
    let reads = 0;
    const signal: AbortSignal = {
        get aborted(): boolean {
            reads++;

            return reads >= 4;
        },
        addEventListener: (): void => {},
        removeEventListener: (): void => {},
        dispatchEvent: (): boolean => true,
        onabort: null,
        reason: undefined,
        throwIfAborted: (): void => {}
    };
    const root: any = {
        id: 'map-id', map: {id: 'map-id', arcGISDefaultBasemap: 'streets'},
        widgets: [], dotNetComponentReference: {}
    };
    element.view = undefined;

    // Checkpoint 4 follows registration of the component's view. That view is undefined when a plain container never
    // builds one, and suppression setup must not throw before the normal unwind runs.
    const result: any = await context.buildArcGisMapView(signal, root, 'view-id', 'map');

    assert.equal(result, null);
    assert.equal(context.arcGisObjectRefs['view-id'], undefined);
});

it('notifies the render callback using the view registered separately from the map', async () => {
    const {context, element}: any = renderHarness();
    const notifications: string[] = [];
    const root: any = {
        id: 'map-id', map: {id: 'map-id'}, widgets: [],
        dotNetComponentReference: {
            invokeMethodAsync: async (name: string): Promise<void> => { notifications.push(name); }
        }
    };
    const signal: AbortSignal = new AbortController().signal;
    await context.buildArcGisMapView(signal, root, 'view-id', 'scene');
    element.view.when = (): Promise<void> => Promise.resolve();
    const callbacks: (() => Promise<void>)[] = [];
    Object.assign(context, {
        // The view's own controls are already wired, so the settle skips the DOM query this harness has no DOM for.
        widgetListenerAdded: new WeakSet([element.view]),
        setUserChangedViewExtent: (): void => {},
        releaseBuildSuppression: (view: any): void => context.buildSuppressionReleases.get(view)?.(),
        setInterval: (callback: () => Promise<void>): number => { callbacks.push(callback); return 1; },
        requestAnimationFrame: (callback: () => Promise<void>): void => { void callback(); }
    });
    const waitSource: string = source.slice(source.indexOf('function waitForRender('),
        source.indexOf('const buildSuppressionReleases'));
    // Any `export` inside the sliced range has to go: the sandbox is a bare script, and the range's contents grow
    // with the file.
    runInNewContext(stripTypeScriptTypes(waitSource.replace(/^export /gm, '')), context);

    context.waitForRender('view-id', null, root.dotNetComponentReference, signal);
    await Promise.resolve();
    await callbacks[0]();

    assert.deepEqual(notifications, ['OnJsViewRendered']);
    // The first settle ends the build's suppression, so the view's later reports reach .NET.
    assert.equal(isExtentNotificationSuppressed(element.view), false);
});

it('drops the failure of a build whose element the page already removed', async () => {
    const {context}: any = renderHarness();
    const coreSource: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');
    const entrySource: string = coreSource.slice(coreSource.indexOf('export async function buildView('),
        coreSource.indexOf('// hides the ArcGIS popup modal'));
    const resetIds: string[] = [];
    const errorIds: string[] = [];
    Object.assign(context, {
        observers: {},
        document: {documentElement: {style: {}}, body: {}},
        MutationObserver: class { observe(): void {} },
        setCursor: (): void => {}, clearError: (): void => {}, addHeadLink: (): void => {},
        resetMapComponent: (id: string): void => { resetIds.push(id); },
        showError: (id: string): void => { errorIds.push(id); },
        // Leaving the page removed the element, and the build failed reading the destroyed element.
        isMapElementConnected: (): boolean => false,
        buildArcGisMapView: async (): Promise<void> => { throw new TypeError("Cannot set properties of undefined (setting 'A')"); }
    });
    runInNewContext(stripTypeScriptTypes(entrySource.replace(/^export /gm, '')), context);

    const result: any = await context.buildView(new AbortController().signal, {id: 'map-id'}, 'view-id', 'scene', 17);

    // Resetting would build a new element on a page that is going away, and the new element is destroyed mid-build in
    // turn; the error would reach .NET for a view that is already disposed.
    assert.equal(result, null);
    assert.deepEqual(resetIds, []);
    assert.deepEqual(errorIds, []);
});

it('keys login observers and error cleanup by the explicit view id', async () => {
    const {context}: any = renderHarness();
    const coreSource: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');
    const entrySource: string = coreSource.slice(coreSource.indexOf('export async function buildView('),
        coreSource.indexOf('// hides the ArcGIS popup modal'));
    const forwarded: any[][] = [];
    const resetIds: string[] = [];
    const errorIds: string[] = [];
    Object.assign(context, {
        observers: {},
        document: {documentElement: {style: {}}, body: {}},
        MutationObserver: class { observe(): void {} },
        setCursor: (): void => {}, clearError: (): void => {}, addHeadLink: (): void => {},
        resetMapComponent: (id: string): void => { resetIds.push(id); },
        showError: (id: string): void => { errorIds.push(id); },
        // The element is still on the page, so the failure is a real one.
        isMapElementConnected: (): boolean => true,
        buildArcGisMapView: async (...args: any[]): Promise<void> => {
            forwarded.push(args);
            throw new Error('render failed');
        }
    });
    runInNewContext(stripTypeScriptTypes(entrySource.replace(/^export /gm, '')), context);
    const root: any = {id: 'map-id'};
    const signal: AbortSignal = new AbortController().signal;

    await assert.rejects(context.buildView(signal, root, 'view-id', 'scene', 17), /render failed/);

    assert.deepEqual(forwarded[0], [signal, root, 'view-id', 'scene', 17]);
    assert.equal(context.observers['view-id'].build, signal);
    assert.equal(context.observers['map-id'], undefined);
    assert.deepEqual(resetIds, ['view-id']);
    assert.deepEqual(errorIds, ['view-id']);
});
