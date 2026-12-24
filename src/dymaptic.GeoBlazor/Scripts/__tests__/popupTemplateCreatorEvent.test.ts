import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildSerializedCallbackArgument } from '../serializedReturn.ts';

// popupTemplateCreatorEvent.ts cannot be imported here: its generated half pulls in @arcgis/core through the graphic
// builders. The envelope builder is sliced out and run against the real size rule with a stubbed projection.
const hubLimit: number = 32 * 1024;

// The projection receives the layer and view ids as well as the event, because the generated builder it stands in
// for takes all three. Declaring it with the event alone made the three-argument stub below unassignable (TS2345).
function loadEnvelopeBuilder(projection: (event: any, layerId: any, viewId: any) => any): any {
    const source: string = readFileSync(new URL('../popupTemplateCreatorEvent.ts', import.meta.url), 'utf8');
    const start: number = source.indexOf('export function buildSerializedPopupTemplateCreatorEvent(');
    const body: string = source.slice(start).replace('export ', '');
    const context: any = {
        buildDotNetPopupTemplateCreatorEvent: projection,
        buildSerializedCallbackArgument: (value: unknown): any =>
            buildSerializedCallbackArgument(value, hubLimit, (bytes: Uint8Array): object => ({ streamOf: bytes }))
    };
    runInNewContext(stripTypeScriptTypes(body), context);

    return context.buildSerializedPopupTemplateCreatorEvent;
}

function polygonEvent(points: number): any {
    const ring: number[][] = Array.from({ length: points }, (_value: unknown, i: number): number[] =>
        [-170 + (i * 0.017291), 55 + (i * 0.009137)]);

    return { graphic: { id: 'g1', attributes: [{ key: '_hidden', value: 'kept', valueType: 'x' }],
        geometry: { type: 'polygon', rings: [ring] } } };
}

it('sends a small projected event as text in the call itself', () => {
    const build: any = loadEnvelopeBuilder((event: any): any => event);

    const envelope: any = build(polygonEvent(10), 'layer', 'view');

    assert.equal(envelope.stream, undefined);
    assert.equal(JSON.parse(envelope.json).graphic.geometry.rings[0].length, 10);
});

it('streams a projected event whose text is over the hub receive limit, with every point', () => {
    const build: any = loadEnvelopeBuilder((event: any): any => event);

    const envelope: any = build(polygonEvent(2500), 'layer', 'view');

    assert.equal(envelope.json, undefined, 'the text arm would overrun a default Blazor Server hub');
    const text: string = new TextDecoder().decode(envelope.stream.streamOf);
    assert.ok(text.length > hubLimit);
    assert.equal(JSON.parse(text).graphic.geometry.rings[0].length, 2500, 'no ring point may be lost');
});

it('keeps an attribute whose name starts with an underscore', () => {
    const build: any = loadEnvelopeBuilder((event: any): any => event);

    const envelope: any = build(polygonEvent(3), 'layer', 'view');

    assert.equal(JSON.parse(envelope.json).graphic.attributes[0].key, '_hidden');
    assert.ok(envelope.json.includes('"key":"_hidden"'),
        'generateSerializableJson drops keys that start with an underscore, which are an application attribute here');
});

it('sends an empty object when the projection yields nothing', () => {
    const build: any = loadEnvelopeBuilder((): any => null);

    assert.equal(build({}, null, null).json, '{}');
});

it('passes the layer and view ids through to the projection', () => {
    const seen: any[] = [];
    const build: any = loadEnvelopeBuilder((event: any, layerId: any, viewId: any): any => {
        seen.push([layerId, viewId]);

        return event;
    });

    build({ graphic: null }, 'layer-9', 'view-9');

    assert.deepEqual(seen, [['layer-9', 'view-9']]);
});
