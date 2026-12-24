import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {buildSerializedCallbackArgument} from '../serializedReturn.ts';

describe('buildSerializedCallbackArgument', () => {
    const recorder = () => {
        const created: Uint8Array[] = [];
        return {created, create: (bytes: Uint8Array) => { created.push(bytes); return {id: created.length}; }};
    };

    it('sends a single argument as plain JSON text, with a string keeping its quotes', () => {
        assert.deepEqual(buildSerializedCallbackArgument('say "hi"', 1024), {json: '"say \\"hi\\""'});
    });

    it('keeps an underscore key that the generic serializer would drop', () => {
        assert.deepEqual(buildSerializedCallbackArgument({_hidden: 1, shown: 2}, 1024),
            {json: '{"_hidden":1,"shown":2}'});
    });

    it('measures the composite as a whole: two arguments that are each small stream together', () => {
        const rec = recorder();
        const half = 'x'.repeat(600);
        const result = buildSerializedCallbackArgument({first: half, second: half}, 1000, rec.create);

        assert.ok('stream' in result);
        assert.equal(rec.created.length, 1);
        const sent = JSON.parse(new TextDecoder().decode(rec.created[0]));
        assert.deepEqual(Object.keys(sent), ['first', 'second']);
        assert.equal(sent.second, half);
    });

    it('sends null for an absent argument', () => {
        assert.deepEqual(buildSerializedCallbackArgument(undefined, 1024), {json: 'null'});
    });

    it('drops the jsComponentReference handles a projected object carries, at any depth', () => {
        const projected = {id: 'g1', symbol: {type: 'simple-fill', jsComponentReference: {__jsObjectId: 7}},
            list: [{jsComponentReference: {__jsObjectId: 8}, keep: 1}]};

        assert.deepEqual(JSON.parse(buildSerializedCallbackArgument(projected, 1 << 20).json!),
            {id: 'g1', symbol: {type: 'simple-fill'}, list: [{keep: 1}]});
    });

    it('skips a circular reference instead of throwing', () => {
        const parent: any = {name: 'p', children: []};
        parent.children.push({name: 'c', parent});

        assert.deepEqual(JSON.parse(buildSerializedCallbackArgument(parent, 1 << 20).json!),
            {name: 'p', children: [{name: 'c'}]});
    });

    it('writes a Set as an array', () => {
        assert.deepEqual(JSON.parse(buildSerializedCallbackArgument({ids: new Set([1, 2])}, 1 << 20).json!),
            {ids: [1, 2]});
    });
});
