/**
 * Walks a decoded protobuf message and applies the graphic, geometry, and symbol fixups to the
 * values that need them.
 *
 * GeoBlazor's protobuf messages are declared flat at package level, so a field whose type is another
 * message is not a lexical child of the declaring type. The walk therefore follows each field's
 * message type through `resolveType` instead of walking `nestedArray`, which is what lets it reach a
 * graphic held by a referenced message rather than only one held by a lexically nested message.
 *
 * A value already on the current path is skipped, so a cyclic value graph terminates. The guard keys
 * on the value, not the type name: a distinct nested value of the same message type still carries a
 * graphic that has to be reached. The path is cleared on the way out, so a sibling branch can visit
 * the value again.
 */

export interface ProtoFieldLike {
    readonly name: string;
    readonly type: string;
    readonly repeated?: boolean;
    readonly resolvedType?: ProtoTypeLike | null;
}

export interface ProtoTypeLike {
    readonly name: string;
    readonly fieldsArray?: readonly ProtoFieldLike[];
}

export type ProtoFixup = (typeName: string, value: any) => boolean;
export type ProtoTypeResolver = (typeName: string) => ProtoTypeLike | undefined;

export function applyProtobufGraphicsFixups(
    protoType: ProtoTypeLike,
    value: any,
    applyFixup: ProtoFixup,
    resolveType: ProtoTypeResolver): void {
    walk(protoType, value, applyFixup, resolveType, new Set<object>());
}

function walk(
    protoType: ProtoTypeLike,
    value: any,
    applyFixup: ProtoFixup,
    resolveType: ProtoTypeResolver,
    onPath: Set<object>): void {
    if (!protoType || !value || typeof value !== 'object') {
        return;
    }

    // A graphic fixup reshapes its own geometry and symbol, so there is nothing left to walk once it
    // has run. Checking it before the path guard also means a repeated graphic is fixed up every time.
    if (applyFixup(protoType.name, value)) {
        return;
    }

    if (onPath.has(value)) {
        return;
    }
    onPath.add(value);

    try {
        for (const field of protoType.fieldsArray ?? []) {
            const fieldValue = value[field.name];

            if (fieldValue === undefined || fieldValue === null) {
                continue;
            }

            const fieldType = resolveType(field.type) ?? field.resolvedType;

            if (!fieldType) {
                continue;
            }

            if (field.repeated) {
                if (!Array.isArray(fieldValue)) {
                    continue;
                }

                for (const item of fieldValue) {
                    walk(fieldType, item, applyFixup, resolveType, onPath);
                }
            } else {
                walk(fieldType, fieldValue, applyFixup, resolveType, onPath);
            }
        }
    } finally {
        onPath.delete(value);
    }
}
