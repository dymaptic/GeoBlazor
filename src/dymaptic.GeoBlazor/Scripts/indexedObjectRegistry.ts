// The GeoBlazor object registries (arcGisObjectRefs, jsObjectRefs and the graphicsRefs groups) map a GeoBlazor id to
// the object built for it. Two problems came from keeping them as plain objects:
//
// 1. Reverse lookups were scans. lookupGeoBlazorId read every entry's uid to find which id an object is registered
//    under, and a query result registers a polygon, its centroid and its extent for every feature, so each readback
//    cost as much as the whole registry: 2,000 parcels blocked the page for 20 seconds.
// 2. Nothing was ever released. A readback mints an id for every geometry and graphic it converts, and graphics
//    added from .NET register their geometry and spatial reference; clearing the graphics left all of them behind,
//    about 10,000 entries per 2,000-feature query.
//
// The registry stays a plain-looking object, because generated code reads, writes, deletes and iterates it directly.
// A Proxy keeps a reverse index current on every write and delete, and holds the values `anchorOf` names weakly: an
// entry for a geometry or graphic lives as long as something else (a view, a layer, a wrapper, a caller) still holds
// the object, and removes itself once the garbage collector reclaims it. A wrapper is kept alive by the object it
// wraps. Every other value is held as before.
//
// The lookup rule is the old scan's: the earliest-registered key whose value is the same object or has the same uid,
// never the "undefined" key and never an empty value.
// No imports from geoBlazor.ts, so this module loads under the Node test runner.

export interface IndexedObjectRegistry {
    refs: Record<string, any>;
    findId(jsObject: any): string | null;
}

// How the registry holds weak values; replaced in tests, where collection cannot be forced.
export interface WeakHolding {
    create(value: object): { deref(): any };
    // Calls onCollected once `value` has been reclaimed. A token lets the caller drop the callback again.
    watch(value: object, onCollected: () => void, token?: object): void;
    unregister?(token: object): void;
}

export interface IndexedObjectRegistryOptions {
    // The object whose lifetime decides an entry's, or null to hold the value strongly. For a wrapper this is the
    // ArcGIS object it wraps, which keeps the wrapper alive for as long as that object lives.
    anchorOf?: (value: any) => object | null;
    weakHolding?: WeakHolding;
}

class WeakEntry {
    readonly ref: { deref(): any };
    readonly token: object;
    readonly anchor: object | null;

    constructor(ref: { deref(): any }, token: object, anchor: object | null = null) {
        this.ref = ref;
        this.token = token;
        this.anchor = anchor;
    }
}

const browserWeakHolding = (): WeakHolding => {
    const finalizer = new FinalizationRegistry<() => void>(onCollected => onCollected());
    return {
        create: value => new WeakRef(value),
        watch: (value, onCollected, token) => finalizer.register(value, onCollected, token),
        unregister: token => finalizer.unregister(token)
    };
};

export function createIndexedObjectRegistry(options: IndexedObjectRegistryOptions = {}): IndexedObjectRegistry {
    const anchorOf = options.anchorOf ?? (() => null);
    const weakHolding = options.weakHolding ?? browserWeakHolding();
    const target: Record<string, any> = {};
    // Registration order of each key, so a lookup can return the earliest match as the scan did.
    const order: Map<string, number> = new Map<string, number>();
    // WeakMap, so the index never keeps a weakly held value alive.
    const keysByObject: WeakMap<object, Set<string>> = new WeakMap<object, Set<string>>();
    const keysByUid: Map<unknown, Set<string>> = new Map<unknown, Set<string>>();
    // The uid recorded for each key when it was indexed, so removal does not have to read it again.
    const indexedUids: Map<string, unknown> = new Map<string, unknown>();
    // Keeps a weakly held wrapper or nested support object alive for as long as its anchor lives. The map holds
    // each anchored value by reference count so replacing one registration does not release another.
    const keepAlive: WeakMap<object, Map<object, number>> = new WeakMap<object, Map<object, number>>();
    let nextOrder = 0;

    const retainValue = (anchor: object, value: object): void => {
        let held = keepAlive.get(anchor);
        if (held === undefined) {
            held = new Map<object, number>();
            keepAlive.set(anchor, held);
        }
        held.set(value, (held.get(value) ?? 0) + 1);
    };

    const releaseValue = (anchor: object, value: object): void => {
        const held = keepAlive.get(anchor);
        if (held === undefined) {
            return;
        }
        const count = (held.get(value) ?? 0) - 1;
        if (count > 0) {
            held.set(value, count);
        } else {
            held.delete(value);
        }
        if (held.size === 0) {
            keepAlive.delete(anchor);
        }
    };

    const readUid = (value: any): unknown => {
        try {
            return value?.uid;
        } catch {
            // A stale map-components binder proxy throws on any read; it can still match by identity.
            return undefined;
        }
    };

    const isObject = (value: any): value is object =>
        (typeof value === 'object' && value !== null) || typeof value === 'function';

    const valueOf = (stored: any): any => stored instanceof WeakEntry ? stored.ref.deref() : stored;

    const addKey = <TKey>(map: Map<TKey, Set<string>> | WeakMap<any, Set<string>>, mapKey: TKey, key: string): void => {
        let keys = map.get(mapKey);
        if (keys === undefined) {
            keys = new Set<string>();
            map.set(mapKey, keys);
        }
        keys.add(key);
    };

    const removeKey = <TKey>(map: Map<TKey, Set<string>> | WeakMap<any, Set<string>>, mapKey: TKey,
        key: string): void => {
        const keys = map.get(mapKey);
        if (keys === undefined) {
            return;
        }
        keys.delete(key);
        if (keys.size === 0) {
            map.delete(mapKey);
        }
    };

    const unindex = (key: string): void => {
        if (!Object.prototype.hasOwnProperty.call(target, key)) {
            return;
        }
        const stored = target[key];
        const value = valueOf(stored);
        // A key that is written again or deleted must not leave its old callback registered until collection.
        if (stored instanceof WeakEntry) {
            weakHolding.unregister?.(stored.token);
            if (isObject(value) && stored.anchor !== null && stored.anchor !== value) {
                releaseValue(stored.anchor, value);
            }
        }
        if (isObject(value)) {
            removeKey(keysByObject, value, key);
        }
        if (indexedUids.has(key)) {
            removeKey(keysByUid, indexedUids.get(key), key);
            indexedUids.delete(key);
        }
    };

    const index = (key: string, value: any): void => {
        if (key === 'undefined' || value === null || value === undefined) {
            return;
        }
        if (isObject(value)) {
            addKey(keysByObject, value, key);
        }
        const uid = readUid(value);
        if (uid !== null && uid !== undefined) {
            addKey(keysByUid, uid, key);
            indexedUids.set(key, uid);
        }
    };

    const anchorFor = (value: any): object | null => {
        if (!isObject(value)) {
            return null;
        }
        try {
            return anchorOf(value);
        } catch {
            return null;
        }
    };

    // What the target stores for a value: the value itself, or a weak entry that removes itself once collected.
    const toStored = (key: string, value: any): any => {
        const anchor = anchorFor(value);
        if (anchor === null) {
            return value;
        }
        if (anchor !== value) {
            retainValue(anchor, value);
        }
        const entry = new WeakEntry(weakHolding.create(value), {}, anchor);
        weakHolding.watch(value, () => {
            // Only the entry this value was stored in; the key may have been reassigned since.
            if (target[key] === entry) {
                unindex(key);
                order.delete(key);
                delete target[key];
            }
        }, entry.token);
        return entry;
    };

    // A weak entry's value can be reclaimed before its FinalizationRegistry callback runs, so a key can be present
    // with nothing behind it. Reads, membership, enumeration and reverse lookup all answer as if the key were gone,
    // because a plain object never reports a key whose value is missing, and callers test for absence that way.
    const purgeIfCollected = (key: string): void => {
        const stored = target[key];
        if (stored instanceof WeakEntry && stored.ref.deref() === undefined) {
            unindex(key);
            order.delete(key);
            delete target[key];
        }
    };

    const purgeAllCollected = (): void => {
        for (const key of Object.keys(target)) {
            purgeIfCollected(key);
        }
    };

    const store = (key: string, value: any): void => {
        const existed = Object.prototype.hasOwnProperty.call(target, key);
        unindex(key);
        target[key] = toStored(key, value);
        if (!existed) {
            // A reassigned key keeps its place, as it does in the object's own key order.
            order.set(key, nextOrder++);
        }
        index(key, value);
    };

    const refs = new Proxy(target, {
        get(obj, key, receiver): any {
            if (typeof key === 'string') {
                purgeIfCollected(key);
            }
            return valueOf(Reflect.get(obj, key, receiver));
        },
        getOwnPropertyDescriptor(obj, key): PropertyDescriptor | undefined {
            if (typeof key === 'string') {
                purgeIfCollected(key);
            }
            const descriptor = Reflect.getOwnPropertyDescriptor(obj, key);
            if (descriptor !== undefined && 'value' in descriptor) {
                descriptor.value = valueOf(descriptor.value);
            }
            return descriptor;
        },
        has(obj, key): boolean {
            if (typeof key === 'string') {
                purgeIfCollected(key);
            }
            return Reflect.has(obj, key);
        },
        ownKeys(obj): ArrayLike<string | symbol> {
            purgeAllCollected();
            return Reflect.ownKeys(obj);
        },
        set(obj, key, value): boolean {
            if (typeof key !== 'string') {
                return Reflect.set(obj, key, value);
            }
            store(key, value);
            return true;
        },
        deleteProperty(obj, key): boolean {
            if (typeof key !== 'string') {
                return Reflect.deleteProperty(obj, key);
            }
            unindex(key);
            order.delete(key);
            return Reflect.deleteProperty(obj, key);
        },
        defineProperty(obj, key, descriptor): boolean {
            if (typeof key !== 'string' || !('value' in descriptor)) {
                return Reflect.defineProperty(obj, key, descriptor);
            }
            store(key, descriptor.value);
            return true;
        }
    });

    const earliest = (candidates: (Set<string> | undefined)[]): string | null => {
        let best: string | null = null;
        let bestOrder = Number.POSITIVE_INFINITY;
        for (const keys of candidates) {
            if (keys === undefined) {
                continue;
            }
            for (const key of keys) {
                // Skip a key whose value the collector has already reclaimed but the finalizer has not yet removed.
                purgeIfCollected(key);
                const keyOrder = order.get(key) ?? Number.POSITIVE_INFINITY;
                if (keyOrder < bestOrder) {
                    best = key;
                    bestOrder = keyOrder;
                }
            }
        }
        return best;
    };

    const findId = (jsObject: any): string | null => {
        if (jsObject === null || jsObject === undefined) {
            return null;
        }
        const byObject = isObject(jsObject) ? keysByObject.get(jsObject) : undefined;
        const uid = readUid(jsObject);
        const byUid = uid === null || uid === undefined ? undefined : keysByUid.get(uid);
        return earliest([byObject, byUid]);
    };

    return {refs, findId};
}

// GeoBlazor's rule for which registry values are held weakly: ArcGIS geometries (spatial references included, whose
// declaredClass is esri.geometry.SpatialReference) and graphics, which readbacks and graphic builders register by the
// thousand. Layers, views, widgets and every other component stay strongly held. A GeoBlazor wrapper (it carries the
// ArcGIS object as `component`) is anchored to the object it wraps.
//
// The list is deliberately the geometry classes GeoBlazor can rebuild in JavaScript, plus esri.Graphic. The other
// esri.geometry.* modules are nested value objects (the support mesh materials, textures and transforms, and
// HeightModelInfo) that live only inside their parent. Rebuilding one would make a detached copy, and holding one
// only weakly lets the collector take it while its id is still in the registry, so an id-only preamble reads null.
// They stay usable by being anchored to the owning Mesh while it lives, or weakly when no Mesh owns them; see
// dymaptic.GeoBlazor.Core#1207 and GeoBlazor issue #1207.
const weakAnchorDeclaredClasses = new Set([
    'esri.geometry.Circle',
    'esri.geometry.Extent',
    'esri.geometry.Geometry',
    'esri.geometry.Mesh',
    'esri.geometry.Multipoint',
    'esri.geometry.Point',
    'esri.geometry.Polygon',
    'esri.geometry.Polyline',
    'esri.geometry.SpatialReference',
    'esri.Graphic'
]);

const nestedGeometrySupportDeclaredClasses = new Set([
    'esri.geometry.HeightModelInfo',
    'esri.geometry.support.MeshComponent',
    'esri.geometry.support.MeshGeoreferencedVertexSpace',
    'esri.geometry.support.MeshLocalVertexSpace',
    'esri.geometry.support.MeshMaterial',
    'esri.geometry.support.MeshMaterialMetallicRoughness',
    'esri.geometry.support.MeshTexture',
    'esri.geometry.support.MeshTextureTransform',
    'esri.geometry.support.MeshTransform',
    'esri.geometry.support.MeshVertexAttributes'
]);

// Builders run inside a Mesh build know their owner, so nested support objects they register are anchored to that
// Mesh instead of to the page. ArcGIS exposes no parent pointer on these support classes.
const meshSupportOwnerByObject: WeakMap<object, object> = new WeakMap<object, object>();
let currentMeshSupportOwner: object | null = null;

export function withMeshSupportOwner<T>(owner: object, build: () => T): T {
    const previous = currentMeshSupportOwner;
    currentMeshSupportOwner = owner;
    try {
        return build();
    } finally {
        currentMeshSupportOwner = previous;
    }
}

export function geometryOrGraphicAnchor(value: any): object | null {
    const inner = typeof value?.component === 'object' && value.component !== null ? value.component : value;
    const declaredClass = inner?.declaredClass;
    if (typeof declaredClass !== 'string') {
        return null;
    }
    if (weakAnchorDeclaredClasses.has(declaredClass)) {
        return inner;
    }
    if (nestedGeometrySupportDeclaredClasses.has(declaredClass)) {
        if (currentMeshSupportOwner !== null) {
            meshSupportOwnerByObject.set(inner, currentMeshSupportOwner);
            return currentMeshSupportOwner;
        }
        const owner = meshSupportOwnerByObject.get(inner);
        // Without a recorded owning Mesh the object is still held weakly; the graph that contains it keeps it
        // alive, and the registry entry disappears after that graph is released instead of pinning it forever.
        return owner ?? inner;
    }
    return null;
}

// A registry of registries: each group assigned to it (graphicsRefs[layerOrViewId] = {}) becomes an indexed registry
// with the same weak holding, so a group of graphics releases a graphic nothing else holds. The entries of the
// assigned object are copied in.
export function createRegistryOfRegistries(
    options: IndexedObjectRegistryOptions = {}): Record<string, Record<string, any>> {
    const target: Record<string, Record<string, any>> = {};
    return new Proxy(target, {
        set(obj, key, value): boolean {
            if (typeof key !== 'string' || value === null || typeof value !== 'object') {
                return Reflect.set(obj, key, value);
            }
            const group = createIndexedObjectRegistry(options).refs;
            for (const entryKey of Object.keys(value)) {
                group[entryKey] = value[entryKey];
            }
            obj[key] = group;
            return true;
        }
    });
}
