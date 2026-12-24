import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import protobuf from 'protobufjs';
import {protoTypeDefinitions} from '../geoblazorProto.ts';
import {
    decodeCollection,
    encodeCollection,
    getOrCreateCollectionType
} from '../protobufCollectionFallback.ts';

// CIM3DSymbolProperties is a real message in the shipped schema that the schema declares no
// collection for, so naming its collection forces the dynamic fallback rather than reusing a
// generated collection message.
const itemType = 'CIM3DSymbolProperties';
const collectionType = 'CIM3DSymbolPropertiesCollection';

// The shipped schema, parsed the way loadProtobuf parses it, so the fallback is exercised against
// the real package layout instead of a hand-built stand-in.
function parsedSchema(): {registry: {[typeName: string]: any}, root: any, namespace: any} {
    // protobufjs types `.root` as a ReflectionObject tree with an index signature; the schema walk below
    // addresses nested namespace objects by name, which that type cannot express.
    const root: any = protobuf.parse(protoTypeDefinitions).root;
    const namespace = root.nested.dymaptic.GeoBlazor.Serialization;
    const registry: {[typeName: string]: any} = {};
    namespace.nestedArray.forEach((type: any) => {
        if (type?.name) {
            registry[type.name] = type;
        }
    });
    return {registry, root, namespace};
}

describe('dynamic protobuf collection fallback', () => {
    it('registers the dynamic message in the Serialization package', () => {
        const {registry, root, namespace} = parsedSchema();
        assert.equal(registry[collectionType], undefined,
            'the schema must not already declare the collection, or the fallback is not forced');

        const built = getOrCreateCollectionType(collectionType, itemType, registry, root);

        assert.ok(built.parent === namespace,
            'the dynamic message belongs to the Serialization package the shipped messages live in, '
            + `not ${built.parent?.fullName ?? 'no package'}`);
        assert.equal(built.fullName, `.dymaptic.GeoBlazor.Serialization.${collectionType}`);
        built.resolveAll();
        assert.equal(built.fields['items'].resolvedType, registry[itemType],
            'the bare item type name must resolve to the shipped message');
    });

    it('builds one schema that both directions share', () => {
        const {registry, root, namespace} = parsedSchema();

        const first = getOrCreateCollectionType(collectionType, itemType, registry, root);
        const second = getOrCreateCollectionType(collectionType, itemType, registry, root);

        assert.equal(first, second, 'a later call reuses the message already in the registry');
        assert.equal(namespace.nestedArray.filter((type: any) => type.name === collectionType).length, 1,
            'the package holds exactly one copy of the message');
        assert.deepEqual(first.fieldsArray.map((field: any) => field.name).sort(), ['isNull', 'items'],
            'both directions share the same two fields');
    });

    it('round-trips null, empty, and non-empty collections distinctly', () => {
        const {registry, root} = parsedSchema();
        const collection = getOrCreateCollectionType(collectionType, itemType, registry, root);

        const nullBytes = encodeCollection(collection, null);
        const emptyBytes = encodeCollection(collection, []);
        const itemBytes = encodeCollection(collection, [{scaleY: 3}]);

        assert.ok(nullBytes.length > 0, 'a null collection must not encode to a zero-length buffer');
        assert.ok(emptyBytes.length > 0, 'an empty collection must not encode to a zero-length buffer');
        assert.equal(decodeCollection(collection, nullBytes), null);
        assert.deepEqual(decodeCollection(collection, emptyBytes), []);
        const items = decodeCollection(collection, itemBytes);
        assert.equal(items?.length, 1);
        assert.equal(items?.[0].scaleY, 3);
    });

    it('reads a generated collection message the same way', () => {
        const {registry, root} = parsedSchema();
        const generated = getOrCreateCollectionType('GraphicCollection', 'Graphic', registry, root);

        assert.equal(generated, registry['GraphicCollection'],
            'an existing collection message is used as-is, never rebuilt');

        assert.equal(decodeCollection(generated, encodeCollection(generated, null)), null);
        assert.deepEqual(decodeCollection(generated, encodeCollection(generated, [])), []);
        assert.deepEqual(decodeCollection(generated, new Uint8Array(0)), [],
            'the zero-length buffer the C# side writes for an empty collection decodes as empty');
    });

    it('reports the protobuf type and preserves the decoder error for malformed input', () => {
        const {registry} = parsedSchema();
        const malformed = new TextEncoder().encode('{"x":12.5,"y":34.75}');

        assert.throws(() => decodeCollection(registry['ScreenPoint'], malformed, 'ScreenPoint'), (error: unknown) => {
            assert.ok(error instanceof Error);
            assert.match(error.message, /ScreenPoint/);
            assert.ok(error.cause instanceof Error, 'the protobuf decoder error must be preserved as the cause');
            return true;
        });
    });
});
