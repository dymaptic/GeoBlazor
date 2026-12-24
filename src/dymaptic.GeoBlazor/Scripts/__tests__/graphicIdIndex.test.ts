import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {GraphicIdIndex} from '../graphicIdIndex.ts';

// graphicsRefs is keyed by layer or view id, then by GeoBlazor graphic id.
function refs(): Record<string, Record<string, any>> {
    return {
        'layer-1': {'g-1': {uid: 'u1'}, 'g-2': {uid: 'u2'}},
        'view-1': {'g-3': {uid: 'u3'}}
    };
}

describe('GraphicIdIndex', () => {
    it('finds a registered graphic by identity', () => {
        const graphicsRefs = refs();
        const index = new GraphicIdIndex(graphicsRefs);

        assert.equal(index.find(graphicsRefs['view-1']['g-3']), 'g-3');
    });

    it('finds a different object with the same uid', () => {
        const index = new GraphicIdIndex(refs());

        assert.equal(index.find({uid: 'u2'}), 'g-2');
    });

    it('returns the first registered entry for a uid, as the scan does', () => {
        const later: any = {uid: 'dup'};
        const index = new GraphicIdIndex({'layer-1': {'g-1': {uid: 'dup'}}, 'layer-2': {'g-2': later}});

        assert.equal(index.find(later), 'g-1');
    });

    it('finds a graphic without a uid only by identity', () => {
        const noUid: any = {};
        const index = new GraphicIdIndex({'layer-1': {'g-1': noUid}});

        assert.equal(index.find(noUid), 'g-1');
        assert.equal(index.find({}), null);
    });

    it('returns null for a graphic that was never registered', () => {
        const index = new GraphicIdIndex(refs());

        assert.equal(index.find({uid: 'new'}), null);
    });

    it('finds a graphic added after the index was built', () => {
        const index = new GraphicIdIndex(refs());
        const graphic = {uid: 'u9'};

        index.add(graphic, 'g-9');

        assert.equal(index.find(graphic), 'g-9');
        assert.equal(index.find({uid: 'u9'}), 'g-9');
    });

    it('drops empty registry entries, as the per-graphic lookup does', () => {
        const graphicsRefs: Record<string, Record<string, any>> = {'layer-1': {'g-1': null, 'g-2': {uid: 'u2'}}};

        new GraphicIdIndex(graphicsRefs);

        assert.deepEqual(Object.keys(graphicsRefs['layer-1']), ['g-2']);
    });

    it('reads each registered uid once, however many graphics are looked up', () => {
        let uidReads = 0;
        const graphicsRefs: Record<string, Record<string, any>> = {'layer-1': {}};
        for (let i = 0; i < 100; i++) {
            const item: any = {};
            Object.defineProperty(item, 'uid', {get: () => { uidReads++; return `u${i}`; }});
            graphicsRefs['layer-1'][`g-${i}`] = item;
        }

        const index = new GraphicIdIndex(graphicsRefs);
        for (let i = 0; i < 2000; i++) {
            index.find({uid: `new-${i}`});
        }

        assert.equal(uidReads, 100);
    });
});
