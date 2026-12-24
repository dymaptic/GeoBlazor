import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {elementRefCaptureId, registerElementRefReviver} from '../elementRefReviver.ts';
import type {ReviverHost} from '../elementRefReviver.ts';

describe('ElementRef reviver', () => {
    it('reads the capture id out of an unrevived stub', () => {
        assert.equal(elementRefCaptureId({__internalId: 'abc'}), 'abc');
    });

    it('ignores values that are not capture-id stubs', () => {
        const values: any[] = [null, undefined, 42, 'text', {}, {__internalId: 7}, {__internalId: null}];

        for (const value of values) {
            assert.equal(elementRefCaptureId(value), null);
        }
    });

    it('swaps a stub for the element it names and leaves other values untouched', () => {
        let reviver: ((key: string, value: any) => any) | null = null;
        const host: ReviverHost = {
            attachReviver(registered: (key: string, value: any) => any): void {
                reviver = registered;
            }
        };
        const element = {tagName: 'DIV'};
        registerElementRefReviver(host, (captureId: string) => (captureId === 'abc' ? element : null));

        assert.notEqual(reviver, null);
        assert.equal(reviver!('argument', {__internalId: 'abc'}), element);
        assert.deepEqual(reviver!('argument', {nested: {__internalId: 'abc'}}),
            {nested: {__internalId: 'abc'}});
    });
});
