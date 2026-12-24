import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import protobuf from 'protobufjs';
import {protoTypeDefinitions} from '../geoblazorProto.ts';
import {restoreDecodedClassName} from '../decodedClassName.ts';

// A Graphic decoded from the shipped schema the way BaseComponent.parseDotNetUint8Array decodes a parameter, so
// the test starts from the object the generated method wrappers actually receive.
function decodedGraphic(): any {
    const root: any = protobuf.parse(protoTypeDefinitions).root;
    const graphicType = root.lookupType('dymaptic.GeoBlazor.Serialization.Graphic');
    const bytes = graphicType.encode(graphicType.fromObject({
        id: 'graphic-1',
        layerId: 'layer-1',
        attributes: [{key: 'OBJECTID', value: '2', valueType: 'oid'}]
    })).finish();

    return graphicType.toObject(graphicType.decode(bytes), {
        defaults: false,
        enums: String,
        longs: String,
        arrays: false,
        objects: false
    });
}

describe('restoreDecodedClassName', () => {
    it('a decoded Graphic has no class name of its own', () => {
        assert.equal(decodedGraphic().geoBlazorClassName, undefined);
    });

    it('names a decoded Graphic parameter so the generated wrapper builds an ArcGIS Graphic', () => {
        const graphic = restoreDecodedClassName('Graphic', decodedGraphic()) as any;

        assert.equal(graphic.geoBlazorClassName, 'Graphic');
        assert.equal(graphic.id, 'graphic-1');
    });

    it('names every item of a decoded Graphic collection', () => {
        const graphics = restoreDecodedClassName('Graphic', [decodedGraphic(), decodedGraphic()]) as any[];

        assert.deepEqual(graphics.map(g => g.geoBlazorClassName), ['Graphic', 'Graphic']);
    });

    it('keeps a class name the value already carries', () => {
        const value = {geoBlazorClassName: 'AttributeBinsGraphic'};

        assert.equal((restoreDecodedClassName('Graphic', value) as any).geoBlazorClassName, 'AttributeBinsGraphic');
    });

    it('leaves other parameter types alone, since an abstract declared type does not name the value', () => {
        const value: any = {type: 'point', x: 1, y: 2};

        restoreDecodedClassName('Geometry', value);

        assert.equal(value.geoBlazorClassName, undefined);
    });

    it('passes null and primitives through', () => {
        assert.equal(restoreDecodedClassName('Graphic', null), null);
        assert.equal(restoreDecodedClassName('Graphic', 'text'), 'text');
    });
});
