// ArcGIS hit-test results are plain objects discriminated by `type`, not Accessor instances with `declaredClass`.
// What makes plain hits read back correctly is the generated readers' `declaredClass ?? type` switch, plus the
// `ground` key inference for a scene hit-test result — not anything in the roots. iViewHit.ts and viewHitTestResult.ts
// are plain pass-throughs to those generated readers, with no override and no type normalization of their own.
// This test drives those roots with @arcgis/core stubbed, the same way builderRegistration.test.ts does, to exercise
// the generated readers end to end.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');

let temporaryDirectory: string;
let gb: any;

const layerId = 'hit-test-graphics-layer';
const layer = { declaredClass: 'esri.layers.GraphicsLayer', type: 'graphics' };
const graphic = { attributes: {}, geometry: null };
const graphicHit = { type: 'graphic', graphic, layer, mapPoint: { x: 12, y: 34 } };

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'view-hit-readback-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import * as gb from '${scriptsDirectory}geoBlazor';
import { buildDotNetIViewHit } from '${scriptsDirectory}iViewHit';
import { buildDotNetViewHitTestResult } from '${scriptsDirectory}viewHitTestResult';
(globalThis as any).GB = { ...gb, buildDotNetIViewHit, buildDotNetViewHitTestResult };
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
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

beforeEach(() => {
    gb.arcGisObjectRefs[layerId] = layer;
});

describe('view hit read-backs with plain ArcGIS hit objects', () => {
    it('routes a graphic hit through graphicHit and resolves its LayerId', async () => {
        const result = await gb.buildDotNetIViewHit(graphicHit, null, null);

        assert.equal(result.layerId, layerId,
            'the plain {type: "graphic"} hit did not resolve its layer id');
        assert.equal(result.type, 'graphic');
        assert.notEqual(result.graphic, null);
    });

    it('routes every non-graphic plain hit type through its generated reader', async () => {
        for (const type of ['layer', 'media', 'raster', 'route']) {
            const result = await gb.buildDotNetIViewHit({ type, mapPoint: { x: 1, y: 2 } }, null, null);

            assert.equal(result.type, type);
            assert.equal(result.mapPoint?.type, 'point',
                `the plain {type: "${type}"} hit fell through to the raw-object path`);
        }
    });

    it('infers the scene hit-test result from its ground field', async () => {
        const result = await gb.buildDotNetViewHitTestResult({
            ground: { mapPoint: { x: 1, y: 2 }, distance: 7 },
            results: [graphicHit],
            screenPoint: { x: 12, y: 34 }
        }, null, null);

        assert.equal(result.ground.distance, 7);
        assert.equal(result.ground.mapPoint?.type, 'point');
        assert.equal(result.results[0].layerId, layerId);
    });

    it('routes a plain ViewHitTestResult through its hit readers', async () => {
        const result = await gb.buildDotNetViewHitTestResult(
            { screenPoint: { x: 12, y: 34 }, results: [graphicHit] }, null, null);

        assert.equal(result.results.length, 1);
        assert.equal(result.results[0].layerId, layerId,
            'a plain ViewHitTestResult bypassed buildDotNetIViewHit and lost the graphic hit LayerId');
        assert.equal(result.results[0].type, 'graphic');
    });
});
