import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');

let temporaryDirectory: string;
let gb: any;

const geoBlazorId = 'c7f3f05b-52f0-4f0f-bca4-2a5a47f16d5c';
const arcGISLayerId = 'Crime_Map_Demo_710';
const layer = {
    declaredClass: 'esri.layers.FeatureLayer',
    type: 'feature',
    id: arcGISLayerId,
    title: 'Crime map demo'
};

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'layer-union-readback-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import * as gb from '${scriptsDirectory}geoBlazor';
import { buildDotNetIEditorLayerUnion } from '${scriptsDirectory}iEditorLayerUnion';
import { buildDotNetILayerWithFeatureTemplatesUnion } from '${scriptsDirectory}iLayerWithFeatureTemplatesUnion';
(globalThis as any).GB = { ...gb, buildDotNetIEditorLayerUnion, buildDotNetILayerWithFeatureTemplatesUnion };
`);
    await build({
        entryPoints: [entry],
        bundle: true,
        format: 'iife',
        platform: 'node',
        outfile: out,
        logLevel: 'silent',
        plugins: [{
            name: 'stub-bare-imports',
            setup(b: any): void {
                b.onResolve({ filter: /.*/ }, (a: any) =>
                    (a.path.startsWith('.') || /^([A-Za-z]:|\/)/.test(a.path) || a.kind === 'entry-point')
                        ? undefined
                        : { path: a.path, namespace: 'stub' });
                b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
                    contents: 'module.exports = Object.assign(new Proxy(function(){}, { get: (t, k) => '
                        + 'k === "__esModule" ? false : k === "log" ? { interceptors: [] } : function(){}, '
                        + 'construct: (t, a) => a[0] || {} }), { defineCustomElements: function(){} });',
                    loader: 'js'
                }));
            }
        }]
    });
    createRequire(import.meta.url)(out);
    gb = (globalThis as any).GB;
    gb.arcGisObjectRefs[geoBlazorId] = layer;
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

describe('layer union read-back', () => {
    for (const builderName of ['buildDotNetIEditorLayerUnion', 'buildDotNetILayerWithFeatureTemplatesUnion']) {
        it(`${builderName} preserves both layer ids`, { timeout: 20000 }, async () => {
            const result = await gb[builderName](layer, null, null);

            assert.equal(result.id, geoBlazorId);
            assert.equal(result.arcGISLayerId, arcGISLayerId);
        });
    }
});
