import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import protobuf from 'protobufjs';
import {protoTypeDefinitions} from '../geoblazorProto.ts';
import {applyProtobufGraphicsFixups} from '../protobufGraphicsTraversal.ts';
import type {ProtoTypeLike} from '../protobufGraphicsTraversal.ts';

// The shipped schema, parsed the same way loadProtobuf parses it, so the walk is exercised against
// the real flat message definitions rather than a hand-built stand-in.
const registry: {[key: string]: ProtoTypeLike} = (() => {
    // protobufjs types `.root` as a ReflectionObject tree with an index signature; the schema walk below
    // addresses nested namespace objects by name, which that type cannot express.
    const root: any = protobuf.parse(protoTypeDefinitions).root;
    const types: {[key: string]: ProtoTypeLike} = {};
    root.nested.dymaptic.GeoBlazor.Serialization.nestedArray.forEach((type: any) => {
        if (type?.name) {
            types[type.name] = type;
        }
    });
    return types;
})();

const resolveType = (typeName: string): ProtoTypeLike | undefined => registry[typeName];

const fixupTypes = new Set(['Graphic', 'Geometry', 'Symbol']);

function recorder(): {calls: {type: string, value: any}[], applyFixup: (typeName: string, value: any) => boolean} {
    const calls: {type: string, value: any}[] = [];
    return {
        calls,
        applyFixup: (typeName: string, value: any) => {
            if (!fixupTypes.has(typeName)) {
                return false;
            }
            calls.push({type: typeName, value});
            return true;
        }
    };
}

// Mirrors updateGraphicForProtobuf in arcGisJsInterop.ts, which cannot be imported here because that
// module reaches into @arcgis/core. The walk hands it the same value the shipped function receives.
function reshapeGraphics(typeName: string, value: any): boolean {
    if (typeName === 'Graphic') {
        if (value.geometry) {
            reshapeGeometry(value.geometry);
        }
        if (value.symbol) {
            reshapeSymbol(value.symbol);
        }
        return true;
    }
    if (typeName === 'Geometry') {
        reshapeGeometry(value);
        return true;
    }
    if (typeName === 'Symbol') {
        reshapeSymbol(value);
        return true;
    }
    return false;
}

function reshapeGeometry(geometry: any): void {
    if (geometry.paths?.length > 0) {
        if (!geometry.paths[0].points) {
            geometry.paths = geometry.paths.map((path: any) => ({
                points: path.map((point: any) => ({coordinates: point}))
            }));
        }
    } else {
        geometry.paths = [];
    }
    if (geometry.rings?.length > 0) {
        if (!geometry.rings[0].points) {
            geometry.rings = geometry.rings.map((ring: any) => ({
                points: ring.map((point: any) => ({coordinates: point}))
            }));
        }
    } else {
        geometry.rings = [];
    }
    if (geometry.points?.length > 0) {
        if (!geometry.points[0].coordinates) {
            geometry.points = geometry.points.map((point: any) => ({coordinates: point}));
        }
    } else {
        geometry.points = [];
    }
}

function reshapeSymbol(symbol: any): void {
    if (symbol.color && !symbol.color.hexOrNameValue) {
        symbol.color = {hexOrNameValue: symbol.color};
    }
    if (symbol.outline?.color && !symbol.outline.color.hexOrNameValue) {
        symbol.outline.color = {hexOrNameValue: symbol.outline.color};
    }
}

function hitTestResultWithGraphic(): any {
    return {
        screenPoint: {x: 10, y: 20},
        results: [
            {
                type: 'graphic',
                graphic: {
                    geometry: {
                        type: 'polygon',
                        rings: [[[0, 0], [1, 0], [1, 1], [0, 0]]],
                        spatialReference: {wkid: 4326}
                    },
                    symbol: {type: 'simple-fill', color: '#ff0000'}
                }
            },
            {
                type: 'graphic',
                graphic: {
                    geometry: {type: 'polyline', paths: [[[2, 2], [3, 3]]]},
                    symbol: {type: 'simple-line', color: '#00ff00'}
                }
            }
        ]
    };
}

describe('applyProtobufGraphicsFixups', () => {
    it('hands a graphic held by a referenced message to the fixup', () => {
        const hitTestResult = hitTestResultWithGraphic();
        const {calls, applyFixup} = recorder();

        applyProtobufGraphicsFixups(registry['HitTestResult'], hitTestResult, applyFixup, resolveType);

        // HitTestResult and ViewHit are both flat messages, so the only path to the graphics is
        // through their field types: HitTestResult.results -> ViewHit.graphic.
        const graphics = calls.filter(call => call.type === 'Graphic');
        assert.equal(graphics.length, 2, 'both repeated hit graphics must reach the fixup');
        assert.equal(graphics[0].value, hitTestResult.results[0].graphic,
            'the fixup must receive the graphic held by the first referenced hit');
        assert.equal(graphics[1].value, hitTestResult.results[1].graphic,
            'the fixup must receive the graphic held by the second referenced hit');
        assert.deepEqual(calls.filter(call => call.type !== 'Graphic'), [],
            'a graphic fixup owns its own geometry and symbol, so neither may be transformed a second time');
    });

    it('makes an indirect graphic encodable after the fixup', () => {
        const hitTestResult = hitTestResultWithGraphic();

        applyProtobufGraphicsFixups(registry['HitTestResult'], hitTestResult, reshapeGraphics, resolveType);

        const hitTestResultType: any = registry['HitTestResult'];
        const encoded = hitTestResultType.encode(hitTestResult).finish();
        const decoded = hitTestResultType.toObject(hitTestResultType.decode(encoded), {
            defaults: false,
            enums: String,
            longs: String,
            arrays: true,
            objects: false
        });

        assert.deepEqual(decoded.results[0].graphic.geometry.rings[0].points,
            [{coordinates: [0, 0]}, {coordinates: [1, 0]}, {coordinates: [1, 1]}, {coordinates: [0, 0]}],
            'the polygon rings must reach the protobuf as point collections');
        assert.deepEqual(decoded.results[1].graphic.geometry.paths[0].points,
            [{coordinates: [2, 2]}, {coordinates: [3, 3]}],
            'the polyline paths must reach the protobuf as point collections');
        assert.equal(decoded.results[0].graphic.symbol.color.hexOrNameValue, '#ff0000',
            'the fill symbol color must survive as a hex value');
        assert.equal(decoded.results[1].graphic.symbol.color.hexOrNameValue, '#00ff00',
            'the line symbol color must survive as a hex value');
    });

    it('walks every item of a collection message', () => {
        const collection = {items: [{geometry: {}, symbol: {}}, {geometry: {}, symbol: {}}]};
        const {calls, applyFixup} = recorder();

        // baseComponent wraps a collection's bare array under the collection message's `items` field,
        // so this is the shape the walk receives on every collection return.
        applyProtobufGraphicsFixups(registry['GraphicCollection'], collection, applyFixup, resolveType);

        const graphics = calls.filter(call => call.type === 'Graphic');
        assert.equal(graphics.length, 2, 'both collection items must reach the fixup');
        assert.equal(graphics[0].value, collection.items[0]);
        assert.equal(graphics[1].value, collection.items[1]);
    });

    it('reaches a graphic in a distinct nested value of the same message type', () => {
        const graphicType: ProtoTypeLike = {name: 'Graphic', fieldsArray: []};
        const nodeType: ProtoTypeLike = {
            name: 'Node',
            fieldsArray: [{name: 'child', type: 'Node'}, {name: 'graphic', type: 'Graphic'}]
        };
        const value = {child: {graphic: {}}, graphic: {}};
        const {calls, applyFixup} = recorder();

        applyProtobufGraphicsFixups(nodeType, value, applyFixup,
            (typeName: string) => typeName === 'Node' ? nodeType : typeName === 'Graphic' ? graphicType : undefined);

        const graphics = calls.filter(call => call.type === 'Graphic');
        assert.equal(graphics.length, 2, 'the outer and the nested child graphic must both reach the fixup');
        assert.ok(graphics.some(call => call.value === value.graphic),
            'the outer graphic must reach the fixup');
        assert.ok(graphics.some(call => call.value === value.child.graphic),
            'the nested child graphic must reach the fixup, because only a repeated value is a cycle');
    });

    it('terminates on a self-referential message graph', () => {
        const nodeType: ProtoTypeLike = {name: 'Node', fieldsArray: [{name: 'child', type: 'Node'}]};
        const value: any = {};
        value.child = value;
        let visits = 0;

        applyProtobufGraphicsFixups(nodeType, value, () => {
            visits += 1;
            return false;
        }, (typeName: string) => typeName === 'Node' ? nodeType : undefined);

        assert.equal(visits, 2, 'the walk visits the type once on the path and stops at the repeat');
    });

    it('terminates on a mutually recursive message graph', () => {
        const aType: ProtoTypeLike = {name: 'A', fieldsArray: [{name: 'b', type: 'B'}]};
        const bType: ProtoTypeLike = {name: 'B', fieldsArray: [{name: 'a', type: 'A'}]};
        const a: any = {};
        const b: any = {};
        a.b = b;
        b.a = a;
        let visits = 0;

        applyProtobufGraphicsFixups(aType, a, () => {
            visits += 1;
            return false;
        }, (typeName: string) => typeName === 'A' ? aType : typeName === 'B' ? bType : undefined);

        assert.equal(visits, 3, 'the walk returns to the first type only until it is already on the path');
    });
});
