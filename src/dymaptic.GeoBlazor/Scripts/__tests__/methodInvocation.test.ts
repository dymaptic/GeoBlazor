import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {invokeWithReceiver} from '../methodInvocation.ts';

describe('serialized method invocation', () => {
    it('preserves the receiver for methods with return values', () => {
        const receiver = {
            value: 42,
            read(this: {value: number}): number {
                return this.value;
            }
        };

        assert.equal(invokeWithReceiver(receiver, 'read', []), 42);
    });

    it('preserves the receiver for void methods', () => {
        const receiver = {
            value: 0,
            write(this: {value: number}, value: unknown): void {
                this.value = value as number;
            }
        };

        invokeWithReceiver(receiver, 'write', [42]);

        assert.equal(receiver.value, 42);
    });
});
