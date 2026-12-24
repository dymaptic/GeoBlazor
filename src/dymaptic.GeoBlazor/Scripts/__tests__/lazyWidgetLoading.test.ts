import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {describe, it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Runs the real lazy-loading code from arcGisJsInterop.ts and geoBlazor.ts against doubles. Every widget
// element module is loaded on demand, so a widget build now waits on a module, and whatever happens to the widget
// during that wait has to be seen when the build resumes.
const interop: string = readFileSync(new URL('../arcGisJsInterop.ts', import.meta.url), 'utf8');
const geoBlazor: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');

// Slices a top-level declaration from `source`, from its signature to the brace that closes its body.
function extract(source: string, signature: string): string {
    const start: number = source.indexOf(signature);
    assert.notEqual(start, -1, `${signature} is still declared`);

    let depth = 0;

    for (let i = source.indexOf('{', start + signature.length - 1); i < source.length; i++) {
        if (source[i] === '{') depth++;
        else if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1).replace(/^export /, '');
    }

    throw new Error(`${signature} has no closing brace`);
}

function extractLine(source: string, prefix: string): string {
    const line: string | undefined = source.split(/\r?\n/).find(l => l.startsWith(prefix));
    assert.ok(line, `${prefix} is still declared`);

    return line;
}

function deferred(): {promise: Promise<void>, resolve: () => void, reject: (error: unknown) => void} {
    let resolve!: () => void;
    let reject!: (error: unknown) => void;
    const promise = new Promise<void>((res, rej) => {
        resolve = res;
        reject = rej;
    });

    return {promise, resolve, reject};
}

function run(code: string, context: any): any {
    runInNewContext(stripTypeScriptTypes(code), context);

    return context;
}

describe('loadMapComponent', () => {
    function loaderContext(loaders: Record<string, () => Promise<unknown>>): any {
        return run(`${extractLine(interop, 'const mapComponentLoadPromises')}
            ${extract(interop, 'export function loadMapComponent(')}
            this.loadMapComponent = loadMapComponent;`, {mapComponentLoaders: loaders, Promise, Object});
    }

    it('shares one in-flight load per tag', async () => {
        let calls = 0;
        const gate = deferred();
        const context = loaderContext({'arcgis-legend': () => { calls++; return gate.promise; }});

        const first = context.loadMapComponent('arcgis-legend');
        const second = context.loadMapComponent('arcgis-legend');
        gate.resolve();
        await Promise.all([first, second]);

        assert.equal(first, second);
        assert.equal(calls, 1);
    });

    it('forgets a failed load so the next caller retries', async () => {
        let calls = 0;
        const context = loaderContext({
            'arcgis-legend': () => ++calls === 1 ? Promise.reject(new Error('chunk failed')) : Promise.resolve()
        });

        await assert.rejects(context.loadMapComponent('arcgis-legend'), /chunk failed/);
        await context.loadMapComponent('arcgis-legend');

        assert.equal(calls, 2);
    });

    it('resolves a tag with no loader, including an inherited property name', async () => {
        const context = loaderContext({});

        for (const tag of ['arcgis-print-panel', 'constructor', 'toString']) {
            const result = context.loadMapComponent(tag);

            assert.ok(result instanceof Promise, `${tag} returned ${typeof result}, not a promise`);
            assert.equal(await result, undefined);
        }
    });
});

describe('addWidget during a pending module load', () => {
    function harness(): any {
        const elementLoad = deferred();
        const buildGate = {current: null as ReturnType<typeof deferred> | null};
        // Set to make every build hand back the same element, as a builder that finds its rendered element does.
        const sharedElement = {current: null as any};
        const context: any = {
            arcGisObjectRefs: {'view-1': {ui: {remove: (): void => {}}}},
            jsObjectRefs: {},
            released: [] as string[],
            unwound: [] as string[],
            destroyed: [] as string[],
            logs: [] as any[][],
            hasValue: (value: any): boolean => value !== undefined && value !== null,
            setCursor: (): void => {},
            markGeoBlazorTeardown: (): void => {},
            document: {querySelector: (): any => ({}), getElementById: (): any => null},
            loadMapComponent: (): Promise<void> => elementLoad.promise,
            widgetTagName: (widget: any): string => widget.mapComponentTagName,
            Popup: class {},
            setComponentTheme: (): void => {},
            setComponentVisibility: (): void => {},
            setWidgetContainer: (): void => {},
            resolveArcGisComponentElement: (): null => null,
            releaseClaimsFor: (id: string): void => { context.released.push(id); },
            unwindMapComponentRegistrations: (id: string): void => { context.unwound.push(id); },
            removeMapComponentObserverAndInterceptor: (): void => {},
            disposeGraphic: (): void => {},
            console: {
                debug: (...args: any[]): void => { context.logs.push(['debug', ...args]); },
                error: (...args: any[]): void => { context.logs.push(['error', ...args]); },
                warn: (...args: any[]): void => { context.logs.push(['warn', ...args]); }
            },
            async buildJsWidget(widget: any): Promise<any> {
                // The generated builder awaits its own element module before it registers anything.
                const gate = buildGate.current;
                if (gate !== null) await gate.promise;
                const destroy = (): void => { context.destroyed.push(widget.id); };
                const built = sharedElement.current ?? {id: widget.id, container: {}, destroy};
                context.arcGisObjectRefs[widget.id] = built;
                context.jsObjectRefs[widget.id] = {wrapper: true};

                return built;
            }
        };

        run(`${extractLine(geoBlazor, 'const pendingWidgetBuilds')}
            ${extractLine(geoBlazor, 'const completedWidgetBuilds')}
            ${extractLine(geoBlazor, 'const teardownCancellationNames')}
            ${extract(geoBlazor, 'export function isTeardownCancellation(')}
            ${extractLine(geoBlazor, 'export const layerBuildsInFlight').replace(/^export /, '')}
            ${extractLine(geoBlazor, 'export const cancelledLayerBuilds').replace(/^export /, '')}
            ${extract(geoBlazor, 'export function isWidgetBuildSuperseded(')}
            ${extract(geoBlazor, 'export function isOwnedByLiveView(')}
            ${extract(geoBlazor, 'export async function disposeMapComponent(')}
            ${extract(geoBlazor, 'export function beginWidgetBuild(')}
            ${extract(geoBlazor, 'export function isWidgetBuildCurrent(')}
            ${extract(geoBlazor, 'export function endWidgetBuild(')}
            ${extract(geoBlazor, 'export function cancelWidgetBuild(')}
            ${extract(interop, 'function unwindStaleWidgetBuild(')}
            ${extract(interop, 'export async function addWidget(')}
            ${extract(interop, 'export function removeWidget(')}
            this.addWidget = addWidget; this.removeWidget = removeWidget; this.cancelWidgetBuild = cancelWidgetBuild;
            this.disposeMapComponent = disposeMapComponent;`,
        context);

        return {context, elementLoad, buildGate, sharedElement};
    }

    const widget = {id: 'widget-1', type: 'search', mapComponentTagName: 'arcgis-search', arcGISComponent: false};

    it('does not build a widget removed while its element module loads', async () => {
        const {context, elementLoad} = harness();

        const adding = context.addWidget(widget, 'view-1', null);
        context.removeWidget('widget-1', 'view-1');
        elementLoad.resolve();
        await adding;

        assert.equal(context.arcGisObjectRefs['widget-1'], undefined);
        assert.equal(context.jsObjectRefs['widget-1'], undefined);
    });

    it('unwinds a widget disposed while its builder was still loading', async () => {
        const {context, elementLoad, buildGate} = harness();
        buildGate.current = deferred();
        elementLoad.resolve();

        const adding = context.addWidget(widget, 'view-1', null);
        await new Promise(resolve => setImmediate(resolve));
        context.cancelWidgetBuild('widget-1');
        buildGate.current.resolve();
        await adding;

        assert.equal(context.arcGisObjectRefs['widget-1'], undefined);
        assert.equal(context.jsObjectRefs['widget-1'], undefined);
        assert.deepEqual(context.released, ['widget-1']);
        assert.deepEqual(context.unwound, ['widget-1']);
        assert.deepEqual(context.destroyed, ['widget-1']);
    });

    it('does not build a widget disposed while its element module loads', async () => {
        const {context, elementLoad} = harness();

        const adding = context.addWidget(widget, 'view-1', null);
        await context.disposeMapComponent('widget-1', 'view-1');
        elementLoad.resolve();
        await adding;

        assert.equal(context.arcGisObjectRefs['widget-1'], undefined);
        assert.equal(context.jsObjectRefs['widget-1'], undefined);
    });

    it('leaves a newer build of the same id alone when an older one resumes on the same element', async () => {
        const {context, elementLoad, buildGate, sharedElement} = harness();
        const element = {id: 'widget-1', container: {}, destroy: (): void => { context.destroyed.push('shared'); }};
        sharedElement.current = element;
        elementLoad.resolve();
        const olderGate = deferred();
        buildGate.current = olderGate;

        const older = context.addWidget(widget, 'view-1', null);
        await new Promise(resolve => setImmediate(resolve));
        buildGate.current = null;
        await context.addWidget(widget, 'view-1', null);
        olderGate.resolve();
        await older;

        assert.equal(context.arcGisObjectRefs['widget-1'], element);
        assert.ok(context.jsObjectRefs['widget-1']);
        assert.deepEqual(context.released, []);
        assert.deepEqual(context.unwound, []);
        assert.deepEqual(context.destroyed, []);
    });

    it('keeps a widget whose build finished undisturbed', async () => {
        const {context, elementLoad} = harness();
        elementLoad.resolve();

        await context.addWidget(widget, 'view-1', null);

        assert.ok(context.arcGisObjectRefs['widget-1']);
        assert.deepEqual(context.released, []);
    });
});

describe('logWidgetBuildError', () => {
    function harness(): any {
        const logs: any[][] = [];
        const context = run(`${extractLine(geoBlazor, 'const teardownCancellationNames')}
            ${extract(geoBlazor, 'export function isTeardownCancellation(')}
            ${extract(interop, 'function logWidgetBuildError(')}
            this.logWidgetBuildError = logWidgetBuildError;`, {
            console: {
                debug: (...args: any[]): void => { logs.push(['debug', ...args]); },
                error: (...args: any[]): void => { logs.push(['error', ...args]); }
            }
        });

        return {context, logs};
    }

    it('logs a teardown cancellation from a widget build at debug level only', () => {
        const {context, logs} = harness();
        const abort = Object.assign(new Error('Aborted'), {name: 'AbortError'});

        context.logWidgetBuildError({type: 'editor'}, abort);

        assert.deepEqual(logs.filter(log => log[0] === 'error'), []);
        assert.equal(logs.length, 1);
        assert.equal(logs[0][0], 'debug');
    });

    it('still logs a real widget build failure at error level', () => {
        const {context, logs} = harness();

        context.logWidgetBuildError({type: 'editor'}, new Error('boom'));

        assert.equal(logs.length, 1);
        assert.equal(logs[0][0], 'error');
        assert.match(String(logs[0][1]), /Error adding widget editor/);
    });
});

describe('loadRenderedMapComponentElements', () => {
    function element(tag: string, children: any[] = []): any {
        return {tagName: tag.toUpperCase(), querySelectorAll: (): any[] => children};
    }

    it('loads only the root\'s own elements and survives one failed module', async () => {
        const requested: string[] = [];
        const warnings: unknown[] = [];
        const context = run(`${extract(interop, 'async function loadRenderedMapComponentElements(')}
            this.sweep = loadRenderedMapComponentElements;`, {
            Promise,
            console: {warn: (...args: unknown[]): void => { warnings.push(args); }},
            loadMapComponent: (tag: string): Promise<void> => {
                requested.push(tag);

                return tag === 'arcgis-legend' ? Promise.reject(new Error('chunk failed')) : Promise.resolve();
            }
        });

        const root = element('arcgis-map', [element('arcgis-legend'), element('arcgis-compass'), element('div')]);
        await context.sweep(root);

        assert.deepEqual(requested.sort(), ['arcgis-compass', 'arcgis-legend', 'arcgis-map']);
        assert.equal(warnings.length, 1);
    });
});
