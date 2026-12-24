// Read-back geometries carry only the fields GeoBlazor models. Polygon, Polyline and Multipoint must not call
// simplifyOperator.isSimple or emit isSimple, and Polygon must not emit centroid (C# has no property for it).
// This drives the real hand-written builders with @arcgis/core stubbed, the same way builderRegistration.test.ts does.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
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
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'geometry-readback-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import { buildDotNetPolygon } from '${scriptsDirectory}polygon';
import { buildDotNetPolyline } from '${scriptsDirectory}polyline';
import { buildDotNetMultipoint } from '${scriptsDirectory}multipoint';
(globalThis as any).GB = { buildDotNetPolygon, buildDotNetPolyline, buildDotNetMultipoint };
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
                b.onLoad({ filter: /.*/, namespace: 'stub' }, (args: any) => {
                    if (args.path.includes('operators/simplifyOperator')) {
                        return {
                            contents: 'const calls = globalThis.__simplifyCalls ??= { isSimple: 0 }; '
                                + 'module.exports = { isSimple: () => { calls.isSimple++; return true; } };',
                            loader: 'js'
                        };
                    }
                    return {
                        // The registration module reads `defineCustomElements` from its stub at module-eval time, and a
                        // named import survives esbuild's CommonJS interop only as an own property of the stub.
                        contents: 'module.exports = Object.assign(new Proxy(function(){}, { get: (t, k) => '
                            + 'k === "__esModule" ? false : k === "log" ? { interceptors: [] } : function(){}, '
                            + 'construct: (t, a) => a[0] || {} }), { defineCustomElements: function(){} });',
                        loader: 'js'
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

describe('geometry read-backs omit derived simplify and centroid fields', () => {
    it('does not emit isSimple or centroid for a polygon', () => {
        const result = builders.buildDotNetPolygon({
            rings: [[[0, 0], [1, 0], [1, 1], [0, 0]]],
            spatialReference: { wkid: 4326 },
            centroid: { x: 1, y: 1 },
            isSimple: false,
            isSelfIntersecting: false
        });

        assert.equal((globalThis as any).__simplifyCalls?.isSimple ?? 0, 0,
            'polygon read-back called simplifyOperator.isSimple');
        assert.equal('isSimple' in result, false, 'polygon read-back still emits isSimple');
        assert.equal('centroid' in result, false, 'polygon read-back still emits centroid');
        assert.deepEqual(result.rings, [[[0, 0], [1, 0], [1, 1], [0, 0]]]);
    });

    it('does not emit isSimple for a polyline', () => {
        const result = builders.buildDotNetPolyline({
            paths: [[[0, 0], [1, 1]]],
            spatialReference: { wkid: 4326 },
            isSimple: false
        });

        assert.equal((globalThis as any).__simplifyCalls?.isSimple ?? 0, 0,
            'polyline read-back called simplifyOperator.isSimple');
        assert.equal('isSimple' in result, false, 'polyline read-back still emits isSimple');
        assert.deepEqual(result.paths, [[[0, 0], [1, 1]]]);
    });

    it('does not emit isSimple for a multipoint', () => {
        const result = builders.buildDotNetMultipoint({
            points: [[0, 0], [1, 1]],
            spatialReference: { wkid: 4326 },
            isSimple: false
        });

        assert.equal((globalThis as any).__simplifyCalls?.isSimple ?? 0, 0,
            'multipoint read-back called simplifyOperator.isSimple');
        assert.equal('isSimple' in result, false, 'multipoint read-back still emits isSimple');
        assert.equal(result.points.length, 2);
    });
});
