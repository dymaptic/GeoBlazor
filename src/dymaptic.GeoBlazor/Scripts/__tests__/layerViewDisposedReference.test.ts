import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// layerView.ts cannot be imported here: its generated half imports @arcgis/core. The hand-written readback
// is sliced out of the root and run against stubs, the way customContent.test.ts does. The slice starts at
// buildDotNetLayerView, so it carries buildDefaultLayerView and buildJsLayerViewWrapper with it.
//
// resolveGeoBlazorId is where the guard against a disposed .NET reference lives, so the real function is
// sliced out of geoBlazor.ts rather than stubbed: a stubbed guard would make these tests assert nothing.
//
// The disposal path they model is the teardown one: destroying a layer view raises `layerview-destroy`,
// whose generated dispatcher builds a LayerViewDestroyEvent through buildDotNetLayerView, while
// unwindMapComponentRegistrations has already deleted dotNetRefs[viewId] for the view being torn down.
function loadLayerViewBuilder(): { build: any, context: any, consoleErrors: any[][] } {
    const scripts: (file: string) => string = (file: string): string =>
        readFileSync(new URL(`../${file}.ts`, import.meta.url), 'utf8');
    const geoBlazorSource: string = scripts('geoBlazor');
    const resolveStart: number = geoBlazorSource.indexOf('export async function resolveGeoBlazorId(');
    const resolveEnd: number = geoBlazorSource.indexOf('// region Utility Functions', resolveStart);
    const resolveGeoBlazorId: string = geoBlazorSource.slice(resolveStart, resolveEnd);

    const layerViewSource: string = scripts('layerView');
    const start: number = layerViewSource.indexOf('export async function buildDotNetLayerView(');
    const body: string = `${resolveGeoBlazorId}\n${layerViewSource.slice(start)}`
        .replace(/^export /gm, '')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
    const consoleErrors: any[][] = [];
    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        // Neither the layer nor the layer view carries a registered id, which is what the readback sees
        // on the teardown path: the layer is already unwound when `layerview-destroy` fires.
        lookupGeoBlazorId: (): string | null => null,
        arcGisObjectRefs: {},
        dotNetRefs: {},
        jsObjectRefs: {},
        readbackMintedIds: new Set(),
        setTimeout,
        clearTimeout,
        console: {
            error: (...args: any[]): void => {
                consoleErrors.push(args);
            }
        },
        modules: {
            './layerView.gb': { buildJsLayerViewGenerated: async (): Promise<object> => ({}) }
        }
    };
    runInNewContext(stripTypeScriptTypes(body), context);

    return { build: context.buildDotNetLayerView, context, consoleErrors };
}

// A layer type with no dedicated layer-view builder, which is what routes the readback to
// buildDefaultLayerView.
function jsLayerView(): any {
    return { layer: { type: 'bing-maps' } };
}

it('reads back a layer view of a destroyed view whose .NET reference is already deleted', async () => {
    const { build } = loadLayerViewBuilder();

    const built: any = await build(jsLayerView(), null, 'view-1');

    assert.equal(built.layerId, null, 'a destroyed view cannot mint an id, so layerId stays unset');
    assert.equal(built.type, 'bing-maps', 'the layer view still reports its layer type');
    assert.ok(!('id' in built), 'an unresolved id must be left out of the payload, not sent as null');
});

it('reads back a layer view of a view whose .NET reference is disposed but still registered', async () => {
    const { build, context, consoleErrors } = loadLayerViewBuilder();
    context.dotNetRefs['view-1'] = {
        invokeMethodAsync: async (): Promise<string> => {
            throw new Error('There is no tracked object with id view-1.');
        }
    };

    const built: any = await build(jsLayerView(), null, 'view-1');

    assert.equal(built.layerId, null, 'a rejected GetId must not fail the readback');
    assert.ok(!('id' in built), 'a rejected GetId must not put a null id in the payload');
    assert.ok(consoleErrors.length > 0, 'a rejected GetId is logged rather than swallowed silently');
});

it('still resolves the layer and view id from a live view reference', async () => {
    const { build, context } = loadLayerViewBuilder();
    const calls: string[] = [];
    const ids: string[] = ['layer-1', 'layerview-1'];
    context.dotNetRefs['view-1'] = {
        invokeMethodAsync: async (method: string): Promise<string> => {
            calls.push(method);

            return ids[calls.length - 1];
        }
    };

    const built: any = await build(jsLayerView(), null, 'view-1');

    assert.equal(built.layerId, 'layer-1', 'the layer id comes from the first GetId');
    assert.equal(built.id, 'layerview-1', 'the layer-view id comes from the second GetId');
    assert.deepEqual(calls, ['GetId', 'GetId'], 'both ids come from the live view');
    assert.ok('layerview-1' in context.jsObjectRefs, 'the layer view is registered under its own id');
});

it('uses the layer id the layer already carries without asking the view', async () => {
    const { build, context } = loadLayerViewBuilder();
    let calls: number = 0;
    context.dotNetRefs['view-1'] = {
        invokeMethodAsync: async (): Promise<string> => {
            calls++;

            return 'from-view';
        }
    };
    context.lookupGeoBlazorId = (): string => 'layer-1';

    const built: any = await build(jsLayerView(), null, 'view-1');

    assert.equal(built.layerId, 'layer-1');
    assert.equal(calls, 0, 'a registered layer needs no GetId call');
});

// Leaving a page mid-load lets the view destroy a layer view while its layerview-create payload is still being built.
// A destroyed layer view's getters read released internals (VectorTileLayerView threw reading `children`), so the
// readback reports no layer view instead.
it('reads back nothing for a layer view the view already destroyed', async () => {
    const { build } = loadLayerViewBuilder();
    const destroyed: any = {
        layer: { type: 'bing-maps' },
        destroyed: true,
        get updating(): boolean { throw new TypeError("Cannot read properties of null (reading 'children')"); }
    };

    assert.equal(await build(destroyed, null, 'view-1'), null);
});

it('reads back nothing when the typed builder found its layer view destroyed', async () => {
    const { build, context } = loadLayerViewBuilder();
    // the layer view was alive at the dispatch and destroyed while the typed builder's module imported
    context.modules['./vectorTileLayerView'] = { buildDotNetVectorTileLayerView: async (): Promise<null> => null };

    assert.equal(await build({ layer: { type: 'vector-tile' } }, null, 'view-1'), null);
});
