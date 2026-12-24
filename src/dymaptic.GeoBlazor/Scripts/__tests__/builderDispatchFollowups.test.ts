// Generated readers that sent values to sanitize, to a cached object, or to the wrong builder (#1232, #1233,
// #1234).
// The dispatchers are bundled as generated, with their concrete builders stubbed so each test sees which builder
// was picked. The CIM placement builder is the real one, because #1234 is about what that builder writes.
// Protobuf payloads are encoded and decoded with the shipped schema, since a decoded value carries `type` but never
// `geoBlazorClassName`.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import protobuf from 'protobufjs';
import { protoTypeDefinitions } from '../geoblazorProto.ts';

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');

// When a dispatcher under test imports one of these modules, the import resolves to a stub whose builders return
// the class name. Other importers get the real module.
const stubbedBuilders: RegExp = new RegExp('^\\./(graphicHit|mediaHit|layerHit|rasterHit|routeHit'
    + '|circle|polygon|point|extent|polyline|multipoint'
    + '|cIMSymbolAnimation[A-Za-z]+|timeSeriesInfo|simpleLineSymbol|meshMaterial|meshMaterialMetallicRoughness'
    + '|telecomNetworkElement|cIM(Multipart|Fixed|LinearContinuous)ColorRamp|cIM(Line|Background)Callout'
    + '|cIMMarkerPlacement[A-Za-z]+|map|webScene|linkChartWidget)$');
const dispatchersUnderTest: RegExp =
    new RegExp('[\\\\/](iViewHit|iSearchGeometry|iCIMBaseAnimation|iDataSeriesInfo|lineSymbol|iMeshComponentMaterial'
        + '|networkElement'
        + '|cIMColorRampBase|cIMCalloutBase|cIMMarkerStrokePlacement|iArcgisReferenceElement)\\.gb\\.ts$');

let temporaryDirectory: string;
let gb: any;

function decode(messageName: string, value: object): any {
    const root: any = protobuf.parse(protoTypeDefinitions).root;
    const messageType = root.lookupType(`dymaptic.GeoBlazor.Serialization.${messageName}`);
    const bytes = messageType.encode(messageType.fromObject(value)).finish();

    // The options BaseComponent.parseDotNetUint8Array decodes with.
    return messageType.toObject(messageType.decode(bytes), {
        defaults: false,
        enums: String,
        longs: String,
        arrays: false,
        objects: false
    });
}

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null, createElement: (): any => ({}) };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'builder-dispatch-followups-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `import { arcGisObjectRefs } from '${scriptsDirectory}geoBlazor';
import { buildJsCIMMarkerPlacementOnLineGenerated } from '${scriptsDirectory}cIMMarkerPlacementOnLine.gb';
import { buildJsIViewHitGenerated } from '${scriptsDirectory}iViewHit.gb';
import { buildJsISearchGeometryGenerated, buildDotNetISearchGeometryGenerated } from '${scriptsDirectory}iSearchGeometry.gb';
import { buildJsICIMBaseAnimationGenerated } from '${scriptsDirectory}iCIMBaseAnimation.gb';
import { buildJsIDataSeriesInfoGenerated } from '${scriptsDirectory}iDataSeriesInfo.gb';
import { buildDotNetLineSymbolGenerated } from '${scriptsDirectory}lineSymbol.gb';
import { buildJsIMeshComponentMaterialGenerated } from '${scriptsDirectory}iMeshComponentMaterial.gb';
import { buildDotNetNetworkElementGenerated } from '${scriptsDirectory}networkElement.gb';
import { buildDotNetCIMColorRampBaseGenerated } from '${scriptsDirectory}cIMColorRampBase.gb';
import { buildDotNetCIMCalloutBaseGenerated } from '${scriptsDirectory}cIMCalloutBase.gb';
import { buildDotNetCIMMarkerStrokePlacementGenerated } from '${scriptsDirectory}cIMMarkerStrokePlacement.gb';
import { buildDotNetIArcgisReferenceElementGenerated } from '${scriptsDirectory}iArcgisReferenceElement.gb';
(globalThis as any).GB = { arcGisObjectRefs, buildJsCIMMarkerPlacementOnLineGenerated, buildJsIViewHitGenerated,
    buildJsISearchGeometryGenerated, buildDotNetISearchGeometryGenerated,
    buildJsICIMBaseAnimationGenerated, buildJsIDataSeriesInfoGenerated, buildDotNetLineSymbolGenerated,
    buildJsIMeshComponentMaterialGenerated, buildDotNetNetworkElementGenerated, buildDotNetCIMColorRampBaseGenerated,
    buildDotNetCIMCalloutBaseGenerated, buildDotNetCIMMarkerStrokePlacementGenerated,
    buildDotNetIArcgisReferenceElementGenerated };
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
                    if (stubbedBuilders.test(a.path) && dispatchersUnderTest.test(a.importer)) {
                        return { path: a.path, namespace: 'builder' };
                    }
                    return (a.path.startsWith('.') || /^([A-Za-z]:|\/)/.test(a.path) || a.kind === 'entry-point')
                        ? undefined
                        : { path: a.path, namespace: 'stub' };
                });
                b.onLoad({ filter: /.*/, namespace: 'builder' }, (a: any) => {
                    const moduleName: string = a.path.slice(2);
                    const name: string = moduleName.startsWith('cIM')
                        ? 'CIM' + moduleName.slice(3)
                        : moduleName[0].toUpperCase() + moduleName.slice(1);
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
    gb = (globalThis as any).GB;
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

describe('CIM builders write their subtype (#1234)', () => {
    it('a plain CIM placement object carries the ArcGIS type literal and its properties', () => {
        const placement: any = gb.buildJsCIMMarkerPlacementOnLineGenerated({
            id: 'placement-1',
            // The JSON converter writes the kebab spelling; the builder must not copy it.
            type: 'c-i-m-marker-placement-on-line',
            angleToLine: true,
            relativeTo: 'LineMiddle'
        });

        assert.equal(placement.type, 'CIMMarkerPlacementOnLine');
        assert.equal(placement.angleToLine, true);
        assert.equal(placement.relativeTo, 'LineMiddle');
    });
});

describe('fail-closed unions read the protobuf type (#1234)', () => {
    it('routes a decoded CIM animation by its type, since it has no class name', async () => {
        // No property set here is unique to one animation, so only the type can pick the builder.
        const animation: any = decode('CIMSymbolAnimationBase', { type: 'CIMSymbolAnimationTransparency' });

        assert.equal(animation.geoBlazorClassName, undefined);
        assert.equal(await gb.buildJsICIMBaseAnimationGenerated(animation), 'CIMSymbolAnimationTransparency');
    });

    it('routes a decoded view hit by its type', async () => {
        const hit: any = decode('ViewHit', { type: 'graphic', layerId: 'layer-1' });

        assert.equal(await gb.buildJsIViewHitGenerated(hit, null, null), 'GraphicHit');
    });

    it('routes a typed media hit by its type', async () => {
        assert.equal(await gb.buildJsIViewHitGenerated({ type: 'media' }, null, null), 'MediaHit');
    });

    it('recognizes a decoded media hit by the protobuf field name mediaElement', async () => {
        const hit: any = decode('ViewHit', { mediaElement: { opacity: 0.5 } });

        assert.equal(hit.type, undefined);
        assert.ok(Object.hasOwn(hit, 'mediaElement'));
        assert.equal(await gb.buildJsIViewHitGenerated(hit, null, null), 'MediaHit');
    });

    it('still prefers the class name when one is present', async () => {
        assert.equal(await gb.buildJsIViewHitGenerated({ geoBlazorClassName: 'RouteHit', type: 'graphic' },
            null, null), 'RouteHit');
    });
});

describe('readers that reach their concrete builder (#1233)', () => {
    it('delegates a time series record, which has no class name, to the TimeSeriesInfo builder', async () => {
        assert.equal(await gb.buildJsIDataSeriesInfoGenerated({ startField: 'start' }), 'TimeSeriesInfo');
    });

    it('reads a plain simple-line object with the SimpleLineSymbol reader', () => {
        assert.equal(gb.buildDotNetLineSymbolGenerated({ type: 'simple-line', width: 2 }), 'SimpleLineSymbol');
        assert.equal(gb.buildDotNetLineSymbolGenerated({ declaredClass: 'esri.symbols.SimpleLineSymbol' }),
            'SimpleLineSymbol');
    });

    it('rebuilds a mesh material it recognizes instead of returning the cached object', async () => {
        const cached: object = { cached: true };
        gb.arcGisObjectRefs['material-1'] = cached;

        try {
            assert.equal(await gb.buildJsIMeshComponentMaterialGenerated(
                { id: 'material-1', geoBlazorClassName: 'MeshMaterial', color: [1, 2, 3] }), 'MeshMaterial');
            assert.equal(await gb.buildJsIMeshComponentMaterialGenerated({ id: 'material-1' }), cached,
                'A value no arm recognizes still falls back to the registered object.');
        } finally {
            delete gb.arcGisObjectRefs['material-1'];
        }
    });

    it('reads a plain network element by the type literal its class name spells', () => {
        assert.equal(gb.buildDotNetNetworkElementGenerated({ type: 'telecomNetworkElement' }),
            'TelecomNetworkElement');

        const element: any = gb.buildDotNetNetworkElementGenerated({ type: 'networkElement', assetGroupCode: 3 });

        assert.equal(element.assetGroupCode, 3);
    });
});

describe('a protobuf circle keeps its shape in geometry unions (#1236)', () => {
    it('routes a decoded polygon-typed circle with center and radius to the Circle builder', async () => {
        const circle: any = decode('Geometry', { type: 'polygon', center: { x: 1, y: 2 }, radius: 5 });

        assert.equal(circle.type, 'polygon');
        assert.equal(circle.geoBlazorClassName, undefined);
        assert.equal(gb.buildJsISearchGeometryGenerated(circle), 'Circle');
        assert.equal(await gb.buildDotNetISearchGeometryGenerated(circle, null, null), 'Circle');
    });
});

describe('a layer hit has its own arm after the raster hit (#1233)', () => {
    it('reads a .NET layer hit, which has no type and nothing unique', async () => {
        assert.equal(await gb.buildJsIViewHitGenerated({ layer: { id: 'layer-1' }, mapPoint: { x: 1, y: 2 } },
            null, null), 'LayerHit');
    });

    it('still reads a raster hit, which has every layer hit member', async () => {
        assert.equal(await gb.buildJsIViewHitGenerated({ layer: {}, mapPoint: {}, bandIds: [1], pixelValue: [2] },
            null, null), 'RasterHit');
    });

    it('still sanitizes a value with nothing recognizable', async () => {
        assert.deepEqual(await gb.buildJsIViewHitGenerated({ unrelated: 1 }, null, null), { unrelated: 1 });
    });
});

describe('shape readers put subclasses first and the base body last (#1232)', () => {
    it('reads a typed color ramp by its literal, even with no distinguishing member', async () => {
        assert.equal(await gb.buildDotNetCIMColorRampBaseGenerated({ type: 'CIMFixedColorRamp' }),
            'CIMFixedColorRamp');
        assert.equal(await gb.buildDotNetCIMColorRampBaseGenerated({ type: 'CIMLinearContinuousColorRamp' }),
            'CIMLinearContinuousColorRamp');
    });

    it('reads a typed background callout that carries an inherited base member', async () => {
        assert.equal(await gb.buildDotNetCIMCalloutBaseGenerated({ type: 'CIMBackgroundCallout', leaderOffset: 2 }),
            'CIMBackgroundCallout');
    });

    it('tests the background callout before the line callout it extends', async () => {
        assert.equal(await gb.buildDotNetCIMCalloutBaseGenerated({ backgroundSymbol: {}, gap: 1 }),
            'CIMBackgroundCallout');
        assert.equal(await gb.buildDotNetCIMCalloutBaseGenerated({ gap: 1 }), 'CIMLineCallout');
    });

    it('reads a base-only callout with the base body', async () => {
        const callout: any = await gb.buildDotNetCIMCalloutBaseGenerated({ leaderOffset: 3 });

        assert.equal(callout.leaderOffset, 3);
    });

    it('reads a typed stroke placement subclass directly', async () => {
        const placement: object =
            { type: 'CIMMarkerPlacementAlongLineRandomSize', controlPointPlacement: 'WithMarkers', randomization: 1 };

        assert.equal(await gb.buildDotNetCIMMarkerStrokePlacementGenerated(placement),
            'CIMMarkerPlacementAlongLineRandomSize');
    });

    it('sends an untyped along-line placement to the AlongLine reader rather than the base body', async () => {
        assert.equal(await gb.buildDotNetCIMMarkerStrokePlacementGenerated({ controlPointPlacement: 'WithMarkers' }),
            'CIMMarkerPlacementAlongLine');
    });
});

describe('a reader with three unlabeled implementations keeps its pass-through fallback (#1232)', () => {
    it('reads a map by its members and a web scene by its class', async () => {
        assert.equal(await gb.buildDotNetIArcgisReferenceElementGenerated({ layers: [] }), 'Map');
        assert.equal(await gb.buildDotNetIArcgisReferenceElementGenerated({ declaredClass: 'esri.WebScene' }),
            'WebScene');
    });

    it('passes an unrecognized element through instead of reading it as a map', async () => {
        const element: any = await gb.buildDotNetIArcgisReferenceElementGenerated({ title: 'unknown' });

        assert.equal(element.title, 'unknown');
    });
});
