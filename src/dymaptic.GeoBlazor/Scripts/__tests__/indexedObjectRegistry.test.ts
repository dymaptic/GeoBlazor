import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {
    createIndexedObjectRegistry,
    createRegistryOfRegistries,
    geometryOrGraphicAnchor,
    withMeshSupportOwner
} from '../indexedObjectRegistry.ts';
import type {WeakHolding} from '../indexedObjectRegistry.ts';

// Stands in for WeakRef and FinalizationRegistry, which a test cannot drive: collect() reclaims a value and runs
// its finalizer, reclaim() clears the reference without running it (the state a real collector leaves until its
// cleanup callback is scheduled), and pending() counts callbacks still registered.
function fakeWeakHolding(): WeakHolding & {
    collect(value: object): void;
    reclaim(value: object): void;
    finalize(value: object): void;
    pending(): number;
} {
    const collected = new Set<object>();
    // Value -> its registration token -> callback, the way FinalizationRegistry keys registrations.
    const callbacks = new Map<object, Map<object, () => void>>();
    const finalize = (value: object): void => {
        for (const callback of [...(callbacks.get(value)?.values() ?? [])]) {
            callback();
        }
    };
    return {
        create: value => ({deref: () => collected.has(value) ? undefined : value}),
        watch: (value, onCollected, token = {}) => {
            const registrations = callbacks.get(value) ?? new Map<object, () => void>();
            registrations.set(token, onCollected);
            callbacks.set(value, registrations);
        },
        unregister: (token: object) => {
            for (const registrations of callbacks.values()) {
                registrations.delete(token);
            }
        },
        collect(value: object): void {
            collected.add(value);
            finalize(value);
        },
        reclaim(value: object): void {
            collected.add(value);
        },
        finalize,
        pending(): number {
            let count = 0;
            for (const registrations of callbacks.values()) {
                count += registrations.size;
            }
            return count;
        }
    };
}

const isGeometry = (value: any): object | null =>
    typeof value?.declaredClass === 'string' && value.declaredClass.startsWith('esri.geometry.') ? value : null;

describe('createIndexedObjectRegistry', () => {
    it('behaves as a plain object for reads, writes, deletes and iteration', () => {
        const {refs} = createIndexedObjectRegistry();
        const a = {uid: 'a'};

        refs['id-a'] = a;
        refs['id-b'] = {uid: 'b'};
        delete refs['id-b'];

        assert.equal(refs['id-a'], a);
        assert.ok(Object.prototype.hasOwnProperty.call(refs, 'id-a'));
        assert.deepEqual(Object.keys(refs), ['id-a']);
        assert.deepEqual(Object.values(refs), [a]);
        const forIn: string[] = [];
        for (const key in refs) {
            forIn.push(key);
        }
        assert.deepEqual(forIn, ['id-a']);
    });

    it('finds an object by identity and by uid', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        const polygon = {uid: 'p1'};
        refs['id-1'] = polygon;

        assert.equal(findId(polygon), 'id-1');
        assert.equal(findId({uid: 'p1'}), 'id-1');
        assert.equal(findId({uid: 'other'}), null);
    });

    it('finds an object without a uid only by identity', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        const plain = {};
        refs['id-1'] = plain;

        assert.equal(findId(plain), 'id-1');
        assert.equal(findId({}), null);
    });

    it('returns the earliest registered key, as the scan did', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        const object = {uid: 'same'};
        refs['first'] = {uid: 'same'};
        refs['second'] = object;

        assert.equal(findId(object), 'first');
    });

    it('keeps a reassigned key in its original position', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        refs['first'] = {uid: 'x'};
        refs['second'] = {uid: 'y'};
        refs['first'] = {uid: 'y'};

        assert.equal(findId({uid: 'y'}), 'first');
    });

    it('forgets an entry once it is deleted or replaced', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        const removed = {uid: 'gone'};
        const replaced = {uid: 'old'};
        refs['id-1'] = removed;
        refs['id-2'] = replaced;

        delete refs['id-1'];
        refs['id-2'] = {uid: 'new'};

        assert.equal(findId(removed), null);
        assert.equal(findId(replaced), null);
        assert.equal(findId({uid: 'new'}), 'id-2');
    });

    it('never matches the "undefined" key or an empty value', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        const object = {uid: 'u'};
        refs['undefined'] = object;
        refs['id-null'] = null;

        assert.equal(findId(object), null);
        assert.equal(findId(null), null);
    });

    it('indexes a value whose uid read throws by identity only', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        const stale: any = {};
        Object.defineProperty(stale, 'uid', {get: () => { throw new Error('stale proxy'); }});
        refs['id-1'] = stale;

        assert.equal(findId(stale), 'id-1');
    });

    it('removes a weakly held entry once its value is collected', () => {
        const holding = fakeWeakHolding();
        const {refs, findId} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
        const polygon = {declaredClass: 'esri.geometry.Polygon', uid: 'p1'};
        refs['id-1'] = polygon;

        assert.equal(refs['id-1'], polygon);
        assert.equal(findId(polygon), 'id-1');

        holding.collect(polygon);

        assert.equal(refs['id-1'], undefined);
        assert.ok(!Object.prototype.hasOwnProperty.call(refs, 'id-1'));
        assert.deepEqual(Object.keys(refs), []);
        assert.equal(findId({uid: 'p1'}), null);
    });

    it('holds every other value strongly', () => {
        const holding = fakeWeakHolding();
        const {refs} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
        const layer = {declaredClass: 'esri.layers.FeatureLayer', uid: 'l1'};
        refs['layer-1'] = layer;

        holding.collect(layer);

        assert.equal(refs['layer-1'], layer);
    });

    it('does not remove a key that was reassigned before the old value was collected', () => {
        const holding = fakeWeakHolding();
        const {refs} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
        const first = {declaredClass: 'esri.geometry.Point', uid: 'a'};
        const second = {declaredClass: 'esri.geometry.Point', uid: 'b'};
        refs['id-1'] = first;
        refs['id-1'] = second;

        holding.collect(first);

        assert.equal(refs['id-1'], second);
    });

    it('reads a weakly held value through Object.values and for...in', () => {
        const holding = fakeWeakHolding();
        const {refs} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
        const point = {declaredClass: 'esri.geometry.Point', uid: 'pt'};
        refs['id-1'] = point;

        assert.deepEqual(Object.values(refs), [point]);
        const read: any[] = [];
        for (const key in refs) {
            read.push(refs[key]);
        }
        assert.deepEqual(read, [point]);
    });

    it('makes each group of a registry of registries hold its values weakly', () => {
        const holding = fakeWeakHolding();
        const graphicsRefs = createRegistryOfRegistries({anchorOf: isGeometry, weakHolding: holding});
        const graphic = {declaredClass: 'esri.geometry.Point', uid: 'g'};

        graphicsRefs['layer-1'] = {};
        graphicsRefs['layer-1']['g-1'] = graphic;
        assert.equal(graphicsRefs['layer-1']['g-1'], graphic);

        holding.collect(graphic);

        assert.deepEqual(Object.keys(graphicsRefs['layer-1']), []);
    });

    it('anchors geometries, spatial references, graphics and their wrappers, and nothing else', () => {
        const polygon = {declaredClass: 'esri.geometry.Polygon'};
        const spatialReference = {declaredClass: 'esri.geometry.SpatialReference'};
        const graphic = {declaredClass: 'esri.Graphic'};
        const wrapper = {component: polygon};

        assert.equal(geometryOrGraphicAnchor(polygon), polygon);
        assert.equal(geometryOrGraphicAnchor(spatialReference), spatialReference);
        assert.equal(geometryOrGraphicAnchor(graphic), graphic);
        assert.equal(geometryOrGraphicAnchor(wrapper), polygon);
        assert.equal(geometryOrGraphicAnchor({declaredClass: 'esri.layers.FeatureLayer'}), null);
        assert.equal(geometryOrGraphicAnchor({declaredClass: 'esri.views.MapView'}), null);
        assert.equal(geometryOrGraphicAnchor({component: {declaredClass: 'esri.widgets.Legend'}}), null);
        assert.equal(geometryOrGraphicAnchor({}), null);
    });

    it('anchors nested geometry support value objects to their owning Mesh and releases them with it', () => {
        // The nested values issue #1207 names are reachable only through their parent geometry and cannot be rebuilt
        // in place, so they have to survive while that parent lives. Anchoring each one to the owning Mesh keeps it
        // alive with the parent and lets the collector reclaim it once the parent is gone, instead of pinning every
        // mesh texture and vertex buffer for the page lifetime.
        const holding = fakeWeakHolding();
        const {refs} = createIndexedObjectRegistry({anchorOf: geometryOrGraphicAnchor, weakHolding: holding});
        const mesh = {declaredClass: 'esri.geometry.Mesh', uid: 'mesh-1'};
        const meshComponent = {declaredClass: 'esri.geometry.support.MeshComponent', uid: 'mc-1'};
        const vertexAttributes = {declaredClass: 'esri.geometry.support.MeshVertexAttributes', uid: 'va-1'};
        const heightModelInfo = {declaredClass: 'esri.geometry.HeightModelInfo', uid: 'hmi-1'};
        refs['mesh-1'] = mesh;

        withMeshSupportOwner(mesh, () => {
            refs['mesh-component-1'] = meshComponent;
            refs['vertex-attributes-1'] = vertexAttributes;
        });

        assert.equal(geometryOrGraphicAnchor(meshComponent), mesh,
            'a nested support object resolves its owning Mesh even after the build context closes');
        assert.equal(geometryOrGraphicAnchor(vertexAttributes), mesh);
        assert.equal(refs['mesh-component-1'], meshComponent,
            'a nested support object survives while its owning Mesh is alive');
        assert.equal(refs['vertex-attributes-1'], vertexAttributes);

        holding.collect(mesh);
        assert.equal(refs['mesh-1'], undefined, 'the owning Mesh entry is released first');

        holding.collect(meshComponent);
        holding.collect(vertexAttributes);
        assert.equal(refs['mesh-component-1'], undefined,
            'a nested support object becomes collectible once the owning Mesh is released');
        assert.equal(refs['vertex-attributes-1'], undefined);

        // HeightModelInfo has no owning Mesh, so it stays weakly anchored to itself and releases after its parent.
        assert.equal(geometryOrGraphicAnchor(heightModelInfo), heightModelInfo);
        refs['height-model-info-1'] = heightModelInfo;
        holding.collect(heightModelInfo);
        assert.equal(refs['height-model-info-1'], undefined);
    });

    it('answers as if a reclaimed value were gone before its finalizer runs', () => {
        // Each probe reads the key first, so a trap that fails to prune is caught rather than hidden by an
        // earlier access in the same test.
        const probes: [string, (refs: Record<string, any>, findId: (value: any) => string | null) => unknown][] = [
            ['get', refs => refs['id-1']],
            ['hasOwnProperty', refs => Object.prototype.hasOwnProperty.call(refs, 'id-1')],
            ['in', refs => 'id-1' in refs],
            ['Object.keys', refs => Object.keys(refs)],
            ['Object.values', refs => Object.values(refs)],
            ['Reflect.ownKeys', refs => Reflect.ownKeys(refs)],
            ['findId', (_refs, findId) => findId({uid: 'p1'})]
        ];

        for (const [name, probe] of probes) {
            const holding = fakeWeakHolding();
            const {refs, findId} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
            const polygon = {declaredClass: 'esri.geometry.Polygon', uid: 'p1'};
            refs['id-1'] = polygon;
            refs['id-2'] = {declaredClass: 'esri.geometry.Polygon', uid: 'p2'};

            holding.reclaim(polygon);

            const answer = probe(refs, findId);
            // Pruning unregisters the reclaimed entry's token, so the surviving entry is the only registration left;
            // a trap that only read past the dead entry would leave two.
            assert.equal(holding.pending(), 1, `${name} must prune the reclaimed entry`);
            assert.equal(refs['id-1'], undefined, `${name} must not report a reclaimed entry`);
            if (name === 'get') assert.equal(answer, undefined);
            if (name === 'hasOwnProperty' || name === 'in') assert.equal(answer, false);
            if (name === 'Object.keys') assert.deepEqual(answer, ['id-2']);
            if (name === 'Object.values') assert.deepEqual((answer as any[]).map(v => v.uid), ['p2']);
            if (name === 'findId') assert.equal(answer, null);
            if (name === 'Reflect.ownKeys') assert.deepEqual(answer, ['id-2']);
        }
    });

    it('unregisters the callback of a deleted entry', () => {
        const holding = fakeWeakHolding();
        const {refs} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
        refs['id-1'] = {declaredClass: 'esri.geometry.Point', uid: 'p1'};
        assert.equal(holding.pending(), 1);

        delete refs['id-1'];

        assert.equal(holding.pending(), 0);
    });

    it('lets a replacement survive the finalizer of the value it replaced', () => {
        const holding = fakeWeakHolding();
        const {refs, findId} = createIndexedObjectRegistry({anchorOf: isGeometry, weakHolding: holding});
        const first = {declaredClass: 'esri.geometry.Polygon', uid: 'p1'};
        const second = {declaredClass: 'esri.geometry.Polygon', uid: 'p1'};
        refs['id-1'] = first;
        assert.equal(holding.pending(), 1);

        refs['id-1'] = second;
        // The replaced entry's callback must not be left registered until the old value is collected.
        assert.equal(holding.pending(), 1);

        holding.reclaim(first);
        holding.finalize(first);

        assert.equal(refs['id-1'], second);
        assert.equal(findId({uid: 'p1'}), 'id-1');
    });

    it('decides a wrapper entry by the wrapper, not by the geometry that anchors it', () => {
        const holding = fakeWeakHolding();
        const {refs} = createIndexedObjectRegistry({anchorOf: geometryOrGraphicAnchor, weakHolding: holding});
        const point = {declaredClass: 'esri.geometry.Point'};
        const wrapper = {component: point};
        refs['id-1'] = wrapper;

        assert.equal(refs['id-1'], wrapper);

        // The anchor lives in the keepAlive map, so losing it must not drop the wrapper's own entry.
        holding.collect(point);
        assert.equal(refs['id-1'], wrapper);

        holding.collect(wrapper);
        assert.equal(refs['id-1'], undefined);
    });

    it('answers without reading every registered value', () => {
        const {refs, findId} = createIndexedObjectRegistry();
        let uidReads = 0;
        for (let i = 0; i < 1000; i++) {
            const item: any = {};
            Object.defineProperty(item, 'uid', {get: () => { uidReads++; return `u${i}`; }});
            refs[`id-${i}`] = item;
        }
        uidReads = 0;

        for (let i = 0; i < 1000; i++) {
            findId({uid: `missing-${i}`});
        }

        assert.equal(uidReads, 0);
    });
});
