import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Run the real ArcGIS log interceptor (and the helpers declared above it) with doubles for the .NET reference, the
// map's error box and the cursor; the rest of geoBlazor.ts needs a browser.
const source: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');
const start: number = source.indexOf('// read-only widget properties that ArcGIS web components assign');
// the interceptor ends at the first closing brace in column 0 after it starts (the file may use CRLF line endings)
const functionStart: number = source.indexOf('export function logUncaughtError(');
const closing: RegExpExecArray = /\r?\n}\r?\n/.exec(source.slice(functionStart))!;
const end: number = functionStart + closing.index + closing[0].length;
const interceptorSource: string = stripTypeScriptTypes(source.slice(start, end)).replaceAll('export function', 'function');

function harness(installWindow: boolean = false): any {
    const calls: any = {dotNet: [] as any[], shownErrors: [] as string[], resets: [] as string[], cursors: [] as any[],
        console: [] as any[], listeners: new Map<string, any>(), now: 0};
    const context: any = {
        Date: { now: (): number => calls.now },
        console: {
            debug: (...a: any[]): void => { calls.console.push(['debug', ...a]); },
            error: (...a: any[]): void => { calls.console.push(['error', ...a]); }
        },
        dotNetRefs: {
            view1: {
                invokeMethodAsync: (method: string, error: any): void => { calls.dotNet.push({method, error}); }
            }
        },
        showError: (viewId: string): void => { calls.shownErrors.push(viewId); },
        resetMapComponent: (viewId: string): void => { calls.resets.push(viewId); },
        setCursor: (cursorType: string, viewId: string): void => { calls.cursors.push([cursorType, viewId]); },
        JSON
    };
    if (installWindow) {
        context.window = {
            addEventListener: (name: string, handler: any): void => { calls.listeners.set(name, handler); }
        };
    }
    runInNewContext(`${interceptorSource}\nthis.logUncaughtError = logUncaughtError;`
        + '\nthis.handleTeardownRejection = handleTeardownRejection;'
        + '\nthis.markGeoBlazorTeardown = markGeoBlazorTeardown;', context);
    return {
        logUncaughtError: context.logUncaughtError,
        handleTeardownRejection: context.handleTeardownRejection,
        markGeoBlazorTeardown: context.markGeoBlazorTeardown,
        calls
    };
}

it('leaves a feature tile that failed to load to ArcGIS instead of surfacing it as a map error', () => {
    const {logUncaughtError, calls} = harness();

    // what ArcGIS logs when a server rejects a tile query (sampleserver6, a tile outside the Albers range)
    const handled: boolean = logUncaughtError('error', 'esri.views.2d.layers.features.FeatureSourceEventLog', 'view1',
        'Failed to load tile 3/0/3/0.', {error: {name: 'request:server', message: 'Failed to execute query.'}});

    assert.equal(handled, false, 'false hands the message back to ArcGIS, which logs it to the console');
    assert.deepEqual(calls.dotNet, [], 'no .NET error callback, so no error box over the map');
    assert.deepEqual(calls.shownErrors, []);
    assert.deepEqual(calls.cursors, [['unset', 'view1']], 'the cursor is still reset, so it cannot be left stuck');
});

it('surfaces a tile layer whose tiles fail outside the feature tile source', () => {
    const {logUncaughtError, calls} = harness();

    // a TileLayer or WebTileLayer whose URL or key is wrong: every tile fails, so this is a real error
    const handled: boolean = logUncaughtError('error', 'esri.layers.support.TileLayer', 'view1',
        'Failed to load tile 3/0/3/0.', {error: {name: 'request:server', message: 'Invalid URL'}});

    assert.equal(handled, true);
    assert.equal(calls.dotNet.length, 1, 'the .NET error callback still runs');
    assert.equal(calls.dotNet[0].method, 'OnJavascriptError');
});

it('treats a log call that names no module as an ordinary error instead of throwing', () => {
    const {logUncaughtError, calls} = harness();

    // ArcGIS does not always name the module. A string operation on the missing name threw out of the interceptor,
    // which lost the message and left the error invisible to .NET.
    const handled: boolean = logUncaughtError('error', undefined as any, 'view1',
        'Failed to load tile 3/0/3/0.', {error: {name: 'request:server', message: 'Failed to execute query.'}});

    assert.equal(handled, true);
    assert.equal(calls.dotNet.length, 1, 'the .NET error callback still runs');
    assert.equal(calls.dotNet[0].method, 'OnJavascriptError');
});

it('describes an error object by its message instead of [object Object]', () => {
    const {logUncaughtError, calls} = harness();

    const handled: boolean = logUncaughtError('error', 'esri.layers.FeatureLayer', 'view1',
        'Layer failed to load.', {error: {name: 'request:server', message: 'Invalid URL'}});

    assert.equal(handled, true);
    assert.equal(calls.dotNet.length, 1);
    assert.equal(calls.dotNet[0].method, 'OnJavascriptError');
    assert.equal(calls.dotNet[0].error.message, 'Layer failed to load., Invalid URL');
});

it('still passes messages below error level straight back to ArcGIS', () => {
    const {logUncaughtError, calls} = harness();

    assert.equal(logUncaughtError('warn', 'esri.views.MapView', 'view1', 'something minor'), false);
    assert.deepEqual(calls.dotNet, []);
});

function basemapLoadError(name: string, message: string): Error {
    const error: Error = new Error(message);
    error.name = name;

    return error;
}

it('leaves the map element alone and logs nothing at error level when a basemap load was aborted', () => {
    const {logUncaughtError, calls} = harness();

    // The build's abort signal fires when the page navigates away mid-load, and ArcGIS logs the cancelled basemap. The
    // interceptor reset the element for it as if the key were missing, which destroyed an element a build still held.
    logUncaughtError('error', 'esri.Basemap', 'view1', '#load()',
        "Failed to load basemap (title: 'Basemap', id: 'basemap-0')", basemapLoadError('AbortError', 'Aborted'));

    assert.deepEqual(calls.resets, [], 'no reset, so no element is replaced and destroyed under a running build');
    assert.deepEqual(calls.shownErrors, [], 'a cancellation is not shown as a map error');
    assert.deepEqual(calls.dotNet, [], 'a cancellation is not sent to .NET as a JavaScript error');
    assert.deepEqual(calls.console.filter((c: any[]) => c[0] === 'error'), [],
        'leaving the page mid-load must log nothing at error level');
});

it('logs nothing at error level when a layer is destroyed while loading', () => {
    const {logUncaughtError, calls} = harness();

    const handled: boolean = logUncaughtError('error', 'esri.layers.FeatureLayer', 'view1', '#load()',
        "Failed to load layer (title: '', id: 'layer-1')",
        {error: {name: 'load:instance-destroyed', message: "Instance of 'esri.layers.FeatureLayer' is already destroyed"}});

    assert.equal(handled, true);
    assert.deepEqual(calls.dotNet, [], 'a destroyed layer is teardown, not a map error');
    assert.deepEqual(calls.console.filter((c: any[]) => c[0] === 'error'), []);
});

it('logs nothing at error level when a layerview load is destroyed mid-load', () => {
    const {logUncaughtError, calls} = harness();

    const handled: boolean = logUncaughtError('error', 'esri.views.support.LayerViewManager', 'global',
        "Failed to create layerview for layer title:'', id:'layer-1' of type 'feature'.",
        {layer: {}, error: {name: 'load:instance-destroyed', message: 'destroyed'}});

    assert.equal(handled, true);
    assert.deepEqual(calls.dotNet, []);
    assert.deepEqual(calls.console.filter((c: any[]) => c[0] === 'error'), []);
});

it('still reports a real layer load error on a live view', () => {
    const {logUncaughtError, calls} = harness();

    const handled: boolean = logUncaughtError('error', 'esri.layers.FeatureLayer', 'view1', '#load()',
        "Failed to load layer (title: '', id: 'layer-1')",
        {error: {name: 'request:server', message: 'Unauthorized'}});

    assert.equal(handled, true);
    assert.equal(calls.dotNet.length, 1);
    assert.equal(calls.dotNet[0].method, 'OnJavascriptError');
    assert.ok(calls.console.some((c: any[]) => c[0] === 'error'));
});

it('still reports a real error logged alongside a teardown cancellation', () => {
    const {logUncaughtError, calls} = harness();

    const handled: boolean = logUncaughtError('error', 'esri.layers.FeatureLayer', 'view1', '#load()',
        {error: {name: 'AbortError', message: 'Aborted'}},
        {error: {name: 'request:server', message: 'Unauthorized'}});

    assert.equal(handled, true, 'a real error alongside a cancellation is not a teardown log');
    assert.equal(calls.dotNet.length, 1);
    assert.equal(calls.dotNet[0].method, 'OnJavascriptError');
    assert.ok(calls.console.some((c: any[]) => c[0] === 'error'));
});

it('registers a teardown-only unhandled rejection handler on the window', () => {
    const {handleTeardownRejection, markGeoBlazorTeardown, calls} = harness(true);
    const handler: any = calls.listeners.get('unhandledrejection');

    assert.equal(typeof handler, 'function', 'the module registers an unhandledrejection listener');
    assert.equal(handler, handleTeardownRejection);
    markGeoBlazorTeardown();

    const abortEvent: any = {
        reason: basemapLoadError('AbortError', 'Aborted'),
        prevented: false,
        preventDefault(): void { this.prevented = true; }
    };
    assert.equal(handler(abortEvent), true);
    assert.equal(abortEvent.prevented, true, 'the browser must not log the teardown cancellation');

    const destroyedEvent: any = {
        reason: {name: 'load:instance-destroyed', message: 'already destroyed'},
        prevented: false,
        preventDefault(): void { this.prevented = true; }
    };
    assert.equal(handler(destroyedEvent), true);
    assert.equal(destroyedEvent.prevented, true);

    const realEvent: any = {
        reason: {name: 'request:server', message: 'Unauthorized'},
        prevented: false,
        preventDefault(): void { this.prevented = true; }
    };
    assert.equal(handler(realEvent), false, 'a real rejection on a live view is left to the browser');
    assert.equal(realEvent.prevented, false);
    assert.deepEqual(calls.console.filter((c: any[]) => c[0] === 'error'), []);
});

it('leaves an AbortError alone when GeoBlazor did not recently tear anything down', () => {
    const {handleTeardownRejection} = harness(true);
    const abortEvent: any = {
        reason: basemapLoadError('AbortError', 'Aborted'),
        prevented: false,
        preventDefault(): void { this.prevented = true; }
    };

    assert.equal(handleTeardownRejection(abortEvent), false, 'an unrelated host-app AbortError is not suppressed');
    assert.equal(abortEvent.prevented, false);
});

it('stops suppressing teardown rejections once the teardown window has passed', () => {
    const {handleTeardownRejection, markGeoBlazorTeardown, calls} = harness(true);
    calls.now = 1000;
    markGeoBlazorTeardown();

    const withinWindow: any = {
        reason: basemapLoadError('AbortError', 'Aborted'),
        prevented: false,
        preventDefault(): void { this.prevented = true; }
    };
    calls.now = 6999;
    assert.equal(handleTeardownRejection(withinWindow), true);
    assert.equal(withinWindow.prevented, true);

    const afterWindow: any = {
        reason: basemapLoadError('AbortError', 'Aborted'),
        prevented: false,
        preventDefault(): void { this.prevented = true; }
    };
    calls.now = 7001;
    assert.equal(handleTeardownRejection(afterWindow), false);
    assert.equal(afterWindow.prevented, false);
});

it('still resets the map element when a basemap fails to load for another reason', () => {
    const {logUncaughtError, calls} = harness();

    logUncaughtError('error', 'esri.Basemap', 'view1', '#load()',
        "Failed to load basemap (title: 'Basemap', id: 'basemap-0')", basemapLoadError('request:server', 'Unauthorized'));

    assert.deepEqual(calls.resets, ['view1']);
    assert.deepEqual(calls.shownErrors, ['view1']);
    assert.ok(calls.console.some((c: any[]) => c[0] === 'error' && String(c[1]).includes('ArcGISApiKey')));
});
