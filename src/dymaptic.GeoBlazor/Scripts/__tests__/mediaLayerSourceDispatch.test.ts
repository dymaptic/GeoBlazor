// The generated media layer source reader falls back to property shape when a payload carries no
// geoBlazorClassName. ImageElement and VideoElement inherit loadError, loadStatus, and loadWarnings from
// MediaElementBase, so those keys must not route a payload to LocalMediaElementSource; only `elements` does.
// The three concrete builders are stubbed so the test observes which one the dispatcher picks.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');
const stubbedBuilders: Record<string, string> = {
    './imageElement': 'buildJsImageElement',
    './localMediaElementSource': 'buildJsLocalMediaElementSource',
    './videoElement': 'buildJsVideoElement'
};

let temporaryDirectory: string;
let dispatch: (dotNetObject: any, layerId: string | null, viewId: string | null) => Promise<any>;

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'media-layer-source-dispatch-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import { buildJsIMediaLayerSourceUnionGenerated } from '${scriptsDirectory}iMediaLayerSourceUnion.gb';
(globalThis as any).MediaDispatch = buildJsIMediaLayerSourceUnionGenerated;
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
                    if (a.path in stubbedBuilders) {
                        return { path: a.path, namespace: 'builder' };
                    }
                    return (a.path.startsWith('.') || /^([A-Za-z]:|\/)/.test(a.path) || a.kind === 'entry-point')
                        ? undefined
                        : { path: a.path, namespace: 'stub' };
                });
                b.onLoad({ filter: /.*/, namespace: 'builder' }, (a: any) => ({
                    contents: `export function ${stubbedBuilders[a.path]}() { return '${stubbedBuilders[a.path]}'; }`,
                    loader: 'js'
                }));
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
    dispatch = (globalThis as any).MediaDispatch;
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

describe('media layer source dispatch without geoBlazorClassName', () => {
    const loadKeys = { loadError: null, loadStatus: 'loaded', loadWarnings: [] };

    it('routes an image payload carrying inherited load keys to ImageElement', async () => {
        assert.equal(await dispatch({ image: 'https://example.com/a.png', ...loadKeys }, null, null),
            'buildJsImageElement');
    });

    it('routes a video payload carrying inherited load keys to VideoElement', async () => {
        assert.equal(await dispatch({ video: 'https://example.com/a.mp4', ...loadKeys }, null, null),
            'buildJsVideoElement');
    });

    it('routes a local source with an empty elements array to LocalMediaElementSource', async () => {
        assert.equal(await dispatch({ elements: [], ...loadKeys }, null, null),
            'buildJsLocalMediaElementSource');
    });

    it('lets geoBlazorClassName win over shape', async () => {
        assert.equal(await dispatch({ geoBlazorClassName: 'VideoElement', elements: [] }, null, null),
            'buildJsVideoElement');
    });
});
