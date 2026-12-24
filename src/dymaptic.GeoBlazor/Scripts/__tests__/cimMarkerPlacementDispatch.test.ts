// CIMMarkerPlacementBaseType reaches the generated marker placement reader in two spellings. The JSON converter
// writes its kebab EnumMember value (`c-i-m-marker-placement-on-line`), while the protobuf decoder, which reads
// enums as strings, yields the schema member name (`CIMMarkerPlacementOnLine`). Every case arm must answer to
// both. The concrete builders are stubbed so the test observes which one the dispatcher picks.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');
const placements: string[] = ['AlongLineSameSize', 'AtExtremities', 'AtMeasuredUnits', 'AtRatioPositions',
    'InsidePolygon', 'OnLine', 'OnVertices', 'PolygonCenter'];

let temporaryDirectory: string;
let dispatch: (dotNetObject: any) => any;

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'cim-marker-placement-dispatch-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import { buildJsICIMMarkerPlacementGenerated } from '${scriptsDirectory}iCIMMarkerPlacement.gb';
(globalThis as any).PlacementDispatch = buildJsICIMMarkerPlacementGenerated;
`);
    await build({
        entryPoints: [entry],
        bundle: true,
        format: 'iife',
        platform: 'node',
        outfile: out,
        logLevel: 'silent',
        plugins: [{
            name: 'stub-builders-and-bare-imports',
            setup(b: any): void {
                b.onResolve({ filter: /.*/ }, (a: any) => {
                    if (/^\.\/cIMMarkerPlacement[A-Za-z]+$/.test(a.path)) {
                        return { path: a.path, namespace: 'builder' };
                    }
                    return (a.path.startsWith('.') || /^([A-Za-z]:|\/)/.test(a.path) || a.kind === 'entry-point')
                        ? undefined
                        : { path: a.path, namespace: 'stub' };
                });
                b.onLoad({ filter: /.*/, namespace: 'builder' }, (a: any) => {
                    const name: string = 'CIM' + a.path.slice('./cIM'.length);
                    return {
                        contents: `export function buildJs${name}() { return '${name}'; }
export function buildDotNet${name}() { return '${name}'; }`,
                        loader: 'js'
                    };
                });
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
    dispatch = (globalThis as any).PlacementDispatch;
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

describe('CIM marker placement dispatch', () => {
    it('routes the JSON kebab discriminator to each placement builder', () => {
        for (const placement of placements) {
            const kebab: string = 'c-i-m-marker-placement-'
                + placement.replace(/[A-Z]/g, (c: string, i: number) => (i > 0 ? '-' : '') + c.toLowerCase());
            assert.equal(dispatch({ type: kebab }), `CIMMarkerPlacement${placement}`, kebab);
        }
    });

    it('routes the protobuf member-name discriminator to each placement builder', () => {
        for (const placement of placements) {
            assert.equal(dispatch({ type: `CIMMarkerPlacement${placement}` }), `CIMMarkerPlacement${placement}`);
        }
    });
});
