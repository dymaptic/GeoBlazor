// The generated builders register the object they build in jsObjectRefs and arcGisObjectRefs under the component id,
// which is what getJsComponent(id) reads. A hand-written builder in a root .ts file replaces the generated one, so it
// has to register in its place: MeshComponent and MeshVertexAttributes did not, so getJsComponent(id) never resolved
// them, and getOrBuildJsComponent rebuilt a MeshComponent on every call because it looks the id up in
// arcGisObjectRefs (GeoBlazor issue #1203). This drives the real builders from geoBlazor.ts with @arcgis/core stubbed,
// the way jsComponentRebuild.test.ts drives the real getJsComponent.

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
let createObjectReferenceCalls = 0;

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {},
        createJSObjectReference: (x: unknown): unknown => { createObjectReferenceCalls++; return x; },
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'builder-registration-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import * as gb from '${scriptsDirectory}geoBlazor';
import { buildJsMeshComponent } from '${scriptsDirectory}meshComponent';
import { buildJsMeshTexture } from '${scriptsDirectory}meshTexture';
import { buildJsMeshVertexAttributes } from '${scriptsDirectory}meshVertexAttributes';
import { buildJsSimpleMarkerSymbol } from '${scriptsDirectory}simpleMarkerSymbol';
(globalThis as any).GB = { ...gb, buildJsMeshComponent, buildJsMeshTexture, buildJsMeshVertexAttributes,
    buildJsSimpleMarkerSymbol };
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

// Each case is a builder whose root .ts file overrides the generated one, so the registration the generator emits is
// that file's responsibility.
const builders: { type: string, dto: (id: string) => any }[] = [
    {
        type: 'MeshComponent',
        dto: (id: string): any => ({ id, faces: [[0, 1, 2]], name: 'component', shading: 'flat' })
    },
    {
        type: 'MeshVertexAttributes',
        dto: (id: string): any => ({ id, position: [0, 0, 0], uv: [0, 0] })
    },
    {
        // MeshTexture delegates to the generated builder, which does register. It is here because the issue named it,
        // so this test would catch a future root file that overrides the builder without registering.
        type: 'MeshTexture',
        dto: (id: string): any => ({ id, url: 'texture.png', transparent: false })
    }
];

describe('a builder whose root .ts file overrides the generated one', () => {
    for (const { type, dto } of builders) {
        it(`registers a ${type} the id can resolve`, async () => {
            const id = `built-${type.toLowerCase()}`;
            delete gb.jsObjectRefs[id];
            delete gb.arcGisObjectRefs[id];

            const built = (gb as any)[`buildJs${type}`](dto(id));

            assert.notEqual(built, null, `buildJs${type} returned null, so nothing could be registered`);
            assert.notEqual(gb.jsObjectRefs[id], undefined,
                `buildJs${type} did not register its object in jsObjectRefs, so getJsComponent(id) cannot find it`);
            assert.notEqual(gb.arcGisObjectRefs[id], undefined,
                `buildJs${type} did not register its object in arcGisObjectRefs, so getOrBuildJsComponent rebuilds `
                + 'it on every call');
            assert.notEqual(await gb.getJsComponent(id), null,
                `getJsComponent('${id}') returned null for a ${type} that was just built`);
        });
    }

    it('stores the built SimpleMarkerSymbol itself without creating a JS object reference', async () => {
        const id = 'built-simple-marker-symbol';
        delete gb.jsObjectRefs[id];
        delete gb.arcGisObjectRefs[id];
        createObjectReferenceCalls = 0;

        const built = gb.buildJsSimpleMarkerSymbol({ id, size: 12 });

        assert.equal(createObjectReferenceCalls, 0,
            'buildJsSimpleMarkerSymbol created a JS object reference for jsObjectRefs, leaving an orphaned '
            + 'Blazor reference');
        assert.equal(gb.jsObjectRefs[id], built,
            'jsObjectRefs did not store the built SimpleMarkerSymbol object itself');
        const transport = await gb.getJsComponent(id);
        assert.notEqual(transport, null, 'getJsComponent did not resolve the built SimpleMarkerSymbol');
        assert.equal(transport.unwrap(), built,
            'getJsComponent did not transport the built SimpleMarkerSymbol object');
    });

    it('builds and registers a protobuf-shaped material and its texture', () => {
        // A Mesh arrives through protobuf, so its material and texture records carry no geoBlazorClassName. The
        // MeshComponent root builder restores the marker so the generated material builder builds and registers its
        // MeshTexture, which MeshTexture.SetUrl later resolves through getJsComponent.
        const componentId = 'protobuf-mesh-component';
        const materialId = 'protobuf-mesh-material';
        const textureId = 'protobuf-mesh-texture';
        for (const id of [componentId, materialId, textureId]) {
            delete gb.jsObjectRefs[id];
            delete gb.arcGisObjectRefs[id];
        }

        const built = gb.buildJsMeshComponent({
            id: componentId,
            faces: [[0, 1, 2]],
            name: 'protobuf-component',
            material: {id: materialId, colorTexture: {id: textureId, url: 'texture.png'}}
        });

        assert.notEqual(built, null, 'buildJsMeshComponent returned null for a protobuf-shaped material');
        assert.notEqual(gb.jsObjectRefs[materialId], undefined,
            'buildJsMeshComponent did not register the material under its id');
        assert.notEqual(gb.jsObjectRefs[textureId], undefined,
            'buildJsMeshComponent did not register the material texture under its id, so MeshTexture.SetUrl cannot '
            + 'resolve the live color texture');
    });

    it('still answers null for an id nothing built', async () => {
        // The control: registration is what makes the lookups above succeed, not something getJsComponent does on its
        // own for a mesh type.
        assert.equal(await gb.getJsComponent('never-built-mesh-component'), null);
    });
});
