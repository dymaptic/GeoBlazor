import protobuf from 'protobufjs';
import type {Type as ProtoType} from 'protobufjs';

// protobufjs assigns its exports dynamically, so Node's ESM loader cannot read the names off the
// module; the same package is loaded in the browser bundle through esbuild's CommonJS interop.
const {Field, Type} = protobuf;

/*
 * Runtime fallback for a protobuf collection message that the shipped schema does not declare.
 *
 * Both directions build the message through `getOrCreateCollectionType`, so the schema an encode
 * writes and the schema a decode reads are always the same two fields:
 *
 * - field 1, `items`, the repeated item messages.
 * - field 1000, `isNull`, the null sentinel, declared `optional` so a present-false value is still
 *   written. A null collection writes the sentinel true; an empty collection writes it false with
 *   no items, which keeps the empty case off the zero-length buffer Blazor's `IJSStreamReference`
 *   marshaling rejects; a non-empty collection writes both.
 *
 * The message is registered in the `Serialization` package because the shipped messages are
 * declared flat there, and a bare item type name resolves against its declaring package.
 */

export type ProtoTypeRegistry = {[typeName: string]: any};

export function getOrCreateCollectionType(collectionTypeName: string, itemTypeName: string,
    registry: ProtoTypeRegistry, protobufRoot: any): ProtoType {
    let collectionType: ProtoType = registry[collectionTypeName];
    if (!collectionType) {
        // create missing protobuf type for array of this type
        collectionType = new Type(collectionTypeName)
            .add(new Field('items', 1, itemTypeName, 'repeated'))
            .add(new Field('isNull', 1000, 'bool', 'optional'));
        registry[collectionTypeName] = collectionType;
        protobufRoot.nested.dymaptic.GeoBlazor.Serialization.add(collectionType);
    }
    return collectionType;
}

export function encodeCollection(collectionType: ProtoType, returnValue: any): Uint8Array {
    if (!Array.isArray(returnValue)) {
        // A null collection has nothing to carry but the sentinel, which still leaves a non-empty
        // buffer; the C# reader maps IsNull back to null.
        return collectionType.encode({isNull: true}).finish();
    }

    // The explicit false is written because the sentinel is optional, so an empty array still
    // leaves the non-empty buffer the interop stream requires, and the C# reader sees a non-null
    // collection instead of the null sentinel.
    return collectionType.encode({items: returnValue, isNull: false}).finish();
}

export function decodeMessage(messageType: ProtoType, uint8: Uint8Array,
    typeName: string = messageType.name): any {
    try {
        return messageType.decode(uint8);
    } catch (error) {
        throw new Error(`Failed to decode ${typeName} protobuf parameter.`, {cause: error});
    }
}

export function decodeCollection(collectionType: ProtoType, uint8: Uint8Array,
    typeName: string = collectionType.name): any[] | null {
    const decoded = decodeMessage(collectionType, uint8, typeName);
    const parsedCollection: any = collectionType.toObject(decoded, {
        defaults: false,
        enums: String,
        longs: String,
        arrays: true,
        objects: false
    });

    if (parsedCollection.isNull === true) {
        return null;
    }

    return parsedCollection.items ?? [];
}
