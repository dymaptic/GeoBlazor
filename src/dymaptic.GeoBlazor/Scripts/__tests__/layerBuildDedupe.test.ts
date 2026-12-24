// A warm-up Layer.Load and an AddLayer can call buildJsLayer for the same C# layer id before either
// build has registered its ArcGIS layer. Both callers must share one build so the map and later
// removal resolve the same JavaScript layer object.

import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');

let temporaryDirectory: string;
let builders: any;

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'layer-build-dedupe-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import { buildJsLayer } from '${scriptsDirectory}layer';
(globalThis as any).GB = { buildJsLayer };
`);
    const layerSource: string = readFileSync(`${scriptsDirectory}layer.ts`, 'utf8');
    const builderByModule = new Map<string, string>();
    for (const match of layerSource.matchAll(/const \{ (buildJs\w+) \} = await import\('([^']+)'\)/g)) {
        builderByModule.set(match[2], match[1]);
    }

    await build({
        entryPoints: [entry],
        bundle: true,
        format: 'iife',
        platform: 'node',
        outfile: out,
        logLevel: 'silent',
        plugins: [{
            name: 'stub-layer-dependencies',
            setup(b: any): void {
                b.onResolve({ filter: /^\.\/geoBlazor$/ }, () => ({ path: 'geoBlazor', namespace: 'stub' }));
                b.onResolve({ filter: /.*/, namespace: 'file' }, (args: any) => {
                    if (args.kind === 'dynamic-import' && builderByModule.has(args.path)) {
                        return { path: args.path, namespace: 'layer-builder-stub' };
                    }

                    return undefined;
                });
                b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
                    contents: `export const arcGisObjectRefs: any = ((globalThis as any).__arcGisObjectRefs ??= {});
export const hasValue = (value: any): boolean => value !== null && value !== undefined;
export const removeCircularReferences = (value: any): any => value;
export const esriConfig: any = {};
export const jsObjectRefs: any = {};
export const layerBuildsInFlight: Map<string, Promise<any>> =
    ((globalThis as any).__layerBuildsInFlight ??= new Map());
export const cancelledLayerBuilds: WeakSet<Promise<any>> =
    ((globalThis as any).__cancelledLayerBuilds ??= new WeakSet());
export const lookupGeoBlazorId = (): undefined => undefined;
export const resolveGeoBlazorId = async (): Promise<undefined> => undefined;`,
                    loader: 'ts'
                }));
                b.onLoad({ filter: /.*/, namespace: 'layer-builder-stub' }, (args: any) => {
                    const builderName: string = builderByModule.get(args.path)!;

                    if (builderName === 'buildJsWCSLayer') {
                        return {
                            contents: `export async function buildJsWCSLayer(dotNetObject: any): Promise<any> {
    const state = ((globalThis as any).__layerBuildState ??= { calls: 0 });
    state.calls++;
    await new Promise((resolve) => setTimeout(resolve, 20));
    if (state.failNext) {
        state.failNext = false;
        throw new Error('build failed');
    }
    return { id: dotNetObject.id, url: dotNetObject.url, build: state.calls };
}`,
                            loader: 'ts'
                        };
                    }

                    return {
                        contents: `export async function ${builderName}(): Promise<any> { return {}; }`,
                        loader: 'ts'
                    };
                });
            }
        }]
    });
    createRequire(import.meta.url)(out);
    builders = (globalThis as any).GB;
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

beforeEach(() => {
    const globals: any = globalThis;
    globals.__layerBuildState = { calls: 0 };
    globals.__arcGisObjectRefs ??= {};
    for (const key of Object.keys(globals.__arcGisObjectRefs)) {
        delete globals.__arcGisObjectRefs[key];
    }
    globals.__layerBuildsInFlight ??= new Map();
    globals.__layerBuildsInFlight.clear();
});

describe('buildJsLayer dedupes concurrent builds for one layer id', () => {
    it('shares one build between concurrent callers and reuses the registry entry afterwards', async () => {
        const dotNetObject = { id: 'layer-1', type: 'wcs', url: 'https://example.test/wcs' };

        const [first, second] = await Promise.all([
            builders.buildJsLayer(dotNetObject, null, null),
            builders.buildJsLayer(dotNetObject, null, null)
        ]);

        assert.equal((globalThis as any).__layerBuildState.calls, 1,
            'concurrent buildJsLayer calls built two ArcGIS layers for the same id');
        assert.strictEqual(first, second, 'concurrent callers received different ArcGIS layers');
        assert.strictEqual((globalThis as any).__arcGisObjectRefs['layer-1'], first,
            'the shared layer was not registered under the C# id');

        const later = await builders.buildJsLayer(dotNetObject, null, null);

        assert.strictEqual(later, first);
        assert.equal((globalThis as any).__layerBuildState.calls, 1,
            'a later call rebuilt an already registered layer');
    });

    it('clears the in-flight build after a failure so a retry can build the layer', async () => {
        const dotNetObject = { id: 'layer-2', type: 'wcs', url: 'https://example.test/wcs' };
        (globalThis as any).__layerBuildState.failNext = true;

        await assert.rejects(() => builders.buildJsLayer(dotNetObject, null, null), /build failed/);

        const layer = await builders.buildJsLayer(dotNetObject, null, null);

        assert.equal((globalThis as any).__layerBuildState.calls, 2);
        assert.equal(layer.id, 'layer-2');
    });

    it('drops the registration made by a build canceled while in flight', async () => {
        const dotNetObject = { id: 'layer-3', type: 'wcs', url: 'https://example.test/wcs' };

        const build = builders.buildJsLayer(dotNetObject, null, null);
        const globals: any = globalThis;
        const inFlight = globals.__layerBuildsInFlight.get('layer-3');
        assert.ok(inFlight, 'the build was not recorded as in flight');

        // What disposeMapComponent does for a layer that is still building.
        globals.__layerBuildsInFlight.delete('layer-3');
        globals.__cancelledLayerBuilds.add(inFlight);

        await build;

        assert.equal(globals.__arcGisObjectRefs['layer-3'], undefined,
            'a canceled build re-registered the disposed layer id');
    });
});
