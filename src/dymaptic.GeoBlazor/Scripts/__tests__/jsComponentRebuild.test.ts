// A geometry, spatial reference or graphic that .NET holds can lose its JavaScript twin to the collector: the object
// registries hold those weakly (see indexedObjectRegistry.ts). getJsComponent is the call every generated member uses
// to resolve its receiver, so a preamble that passes only the id answers null once the entry is gone, and the member
// returns null with no interop call and no error (GeoBlazor issue #1183). This drives the real geoBlazor.ts from the
// state a collection leaves behind - no registry entry for the id - with @arcgis/core stubbed, the way
// callbackProjectionBatch.test.ts drives the generated callbacks.
//
// Runs under `npm test` with the other Scripts tests (Node 24 strips the type annotations itself).

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import { createIndexedObjectRegistry, geometryOrGraphicAnchor } from '../indexedObjectRegistry.ts';
import type { WeakHolding } from '../indexedObjectRegistry.ts';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');

let temporaryDirectory: string;
let gb: any;

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'js-component-rebuild-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import * as gb from '${scriptsDirectory}geoBlazor';\n(globalThis as any).GB = gb;\n`);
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
                    // The registration module reads `defineCustomElements` from its stub at module-eval time, and a
                    // named import survives esbuild's CommonJS interop only as an own property of the stub.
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
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

// Stands in for WeakRef and FinalizationRegistry, which a test cannot drive. collect() reclaims a value the way the
// collector does, including its finalizer callback.
function fakeWeakHolding(): WeakHolding & { collect(value: object): void } {
    const collected = new Set<object>();

    return {
        create: value => ({ deref: () => collected.has(value) ? undefined : value }),
        watch: (): void => {},
        collect(value: object): void {
            collected.add(value);
        }
    };
}

const polygonDto = (id: string): any => ({
    id,
    rings: [[[0, 0], [10, 0], [10, 10], [0, 0]]],
    spatialReference: { wkid: 102100 }
});

const spatialReferenceDto = (id: string): any => ({ id, wkid: 102100 });

const graphicDto = (id: string): any => ({ id, layerId: 'layer-1' });

function forget(id: string): void {
    delete gb.jsObjectRefs[id];
    delete gb.arcGisObjectRefs[id];
}

describe('a receiver whose registry entry the collector took', () => {
    it('is gone from the registry once the collector reclaims it', () => {
        const weakHolding = fakeWeakHolding();
        const registry = createIndexedObjectRegistry({ anchorOf: geometryOrGraphicAnchor, weakHolding });
        const polygon = { declaredClass: 'esri.geometry.Polygon', uid: 'polygon-uid' };

        registry.refs['collected-polygon'] = polygon;

        assert.equal(registry.refs['collected-polygon'], polygon);

        weakHolding.collect(polygon);

        assert.equal(registry.refs['collected-polygon'], undefined,
            'a collected geometry stays in the registry, so the readback this test reproduces is not the '
            + 'post-collection state');
    });

    it('answers null to the id-only preamble a generated method used to emit', async () => {
        forget('id-only-polygon');

        assert.equal(await gb.getJsComponent('id-only-polygon'), null,
            'the id alone must not resolve anything once the entry is gone, which is the null the generated '
            + 'method returned with no interop call and no error');
    });

    it('rebuilds a polygon from the .NET object the generated preamble now passes', async () => {
        const id = 'rebuilt-polygon';
        forget(id);

        const rebuilt = await gb.getJsComponent(id, polygonDto(id), 'Polygon');

        assert.notEqual(rebuilt, null,
            'a Polygon the collector took was not rebuilt from the .NET object, so Polygon.Contains and the ten '
            + 'other generated members on it return null');
        assert.equal(gb.jsObjectRefs[id]?.geoBlazorId, id,
            'the rebuilt polygon was not registered under its id, so the next call would have to rebuild again');
    });

    it('rebuilds a spatial reference from the .NET object', async () => {
        const id = 'rebuilt-spatial-reference';
        forget(id);

        const rebuilt = await gb.getJsComponent(id, spatialReferenceDto(id), 'SpatialReference');

        assert.notEqual(rebuilt, null,
            'a SpatialReference the collector took was not rebuilt, so the 42 generated accessors on it read '
            + 'null, starting with Wkid');
        assert.notEqual(gb.jsObjectRefs[id], undefined,
            'the rebuilt spatial reference was not registered under its id');
    });

    it('rebuilds a graphic from the .NET object', async () => {
        const id = 'rebuilt-graphic';
        forget(id);

        const rebuilt = await gb.getJsComponent(id, graphicDto(id), 'Graphic');

        assert.notEqual(rebuilt, null,
            'a Graphic the collector took was not rebuilt, so Graphic.SetAttributes and the batch highlight '
            + 'helpers drop it');
        assert.notEqual(gb.jsObjectRefs[id], undefined, 'the rebuilt graphic was not registered under its id');
    });

    it('does not rebuild a type the switch does not name', async () => {
        const id = 'not-rebuildable';

        // A layer is held strongly, so the generator never passes a DTO for one. The switch is what decides, and
        // this pins that a DTO alone is not a rebuild.
        assert.equal(await gb.getJsComponent(id, { id }, 'FeatureLayer'), null,
            'getJsComponent rebuilt a type the registries hold strongly, which means the switch grew a case the '
            + 'generator rule does not know about');
    });
});
