import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createProjectionBatches } from '../projectionBatch.ts';

// projectionBatch.ts is a leaf module, so the sharing rules run directly. The generated wrapper and the real id
// resolver are exercised in callbackProjectionBatch.test.ts.

function deferred<T>(): { promise: Promise<T>, resolve: (value: T) => void, reject: (error: unknown) => void } {
    let resolve!: (value: T) => void;
    let reject!: (error: unknown) => void;
    const promise: Promise<T> = new Promise<T>((res: (value: T) => void, rej: (error: unknown) => void): void => {
        resolve = res;
        reject = rej;
    });

    return { promise, resolve, reject };
}

describe('createProjectionBatches', () => {
    it('projects each object once for callbacks that overlap on one array', async () => {
        const batches = createProjectionBatches();
        const items: { id: number }[] = [{ id: 1 }, { id: 2 }, { id: 3 }];
        let conversions: number = 0;
        const convert = async (item: { id: number }): Promise<{ projected: number }> => {
            conversions++;
            await Promise.resolve();
            return { projected: item.id };
        };

        const results = await Promise.all(items.map((item: { id: number }) =>
            batches.run(items, async (project) => ({
                item: await project('thing', item, convert),
                all: await Promise.all(items.map((i: { id: number }) => project('thing', i, convert)))
            }))));

        assert.equal(conversions, 3, 'N callbacks over N objects project N objects, not N * N');
        assert.deepEqual(results.map((r) => r.item.projected), [1, 2, 3]);

        for (const result of results) {
            assert.deepEqual(result.all.map((p: { projected: number }) => p.projected), [1, 2, 3]);
        }

        // the item and its entry in the array are one projection
        assert.equal(results[0].item, results[0].all[0]);
    });

    it('keeps array order and duplicates for every callback', async () => {
        const batches = createProjectionBatches();
        const a: { n: string } = { n: 'a' };
        const b: { n: string } = { n: 'b' };
        const array: { n: string }[] = [a, b, a];
        const convert = async (o: { n: string }): Promise<string> => o.n;

        const seen: string[][] = await Promise.all(array.map((_item: { n: string }) =>
            batches.run(array, async (project) =>
                await Promise.all(array.map((i: { n: string }) => project('x', i, convert))))));

        for (const projected of seen) {
            assert.deepEqual(projected, ['a', 'b', 'a']);
        }
    });

    it('drops the batch when the last overlapping callback settles, so a later call projects fresh state', async () => {
        const batches = createProjectionBatches();
        const array: { v: number }[] = [{ v: 1 }];
        let conversions: number = 0;
        const convert = async (o: { v: number }): Promise<number> => {
            conversions++;
            return o.v;
        };

        assert.equal(await batches.run(array, (project) => project('x', array[0], convert)), 1);

        array[0].v = 2;

        assert.equal(await batches.run(array, (project) => project('x', array[0], convert)), 2,
            'a call after the batch settled sees the changed object');
        assert.equal(conversions, 2);
    });

    it('does not share between two arrays, two conversion kinds, or two registries', async () => {
        const object: { v: number } = { v: 1 };
        const first: { v: number }[] = [object];
        const second: { v: number }[] = [object];
        let conversions: number = 0;
        const convert = async (o: { v: number }): Promise<number> => {
            conversions++;
            return o.v;
        };
        const batches = createProjectionBatches();
        const otherOwner = createProjectionBatches();

        await Promise.all([
            batches.run(first, (project) => project('x', object, convert)),
            batches.run(second, (project) => project('x', object, convert)),
            batches.run(first, (project) => project('y', object, convert)),
            otherOwner.run(first, (project) => project('x', object, convert))
        ]);

        assert.equal(conversions, 4);
    });

    it('does not keep a failed projection, and a waiter on it converts for itself', async () => {
        const batches = createProjectionBatches();
        const array: { v: number }[] = [{ v: 1 }];
        const gate = deferred<void>();
        let attempts: number = 0;
        const convert = async (o: { v: number }): Promise<number> => {
            attempts++;

            if (attempts === 1) {
                await gate.promise;
                throw new Error('transient');
            }

            return o.v;
        };

        const creator = batches.run(array, (project) => project('x', array[0], convert));
        const waiter = batches.run(array, (project) => project('x', array[0], convert));
        gate.resolve();

        await assert.rejects(creator, /transient/);
        assert.equal(await waiter, 1, 'the waiter is not failed by a conversion that was not its own');

        // retry: the failed projection was not kept
        assert.equal(await batches.run(array, (project) => project('x', array[0], convert)), 1);
    });

    it('releases the batch when the work throws', async () => {
        const batches = createProjectionBatches();
        const array: object[] = [{}];
        let conversions: number = 0;
        const convert = async (): Promise<number> => ++conversions;

        await assert.rejects(batches.run(array, async (project) => {
            await project('x', array[0], convert);
            throw new Error('work failed');
        }), /work failed/);

        assert.equal(await batches.run(array, (project) => project('x', array[0], convert)), 2);
    });

    it('runs without sharing when there is no array object', async () => {
        const batches = createProjectionBatches();
        let conversions: number = 0;
        const convert = async (): Promise<number> => ++conversions;

        await batches.run(null, (project) => project('x', 'same', convert));
        await batches.run(undefined, (project) => project('x', 'same', convert));

        assert.equal(conversions, 2);
    });

    it('lets primitive members share by value', async () => {
        const batches = createProjectionBatches();
        const array: string[] = ['a', 'a', 'b'];
        let conversions: number = 0;
        const convert = async (s: string): Promise<string> => {
            conversions++;
            return s.toUpperCase();
        };

        const out: string[] = await batches.run(array, (project) =>
            Promise.all(array.map((s: string) => project('x', s, convert))));

        assert.deepEqual(out, ['A', 'A', 'B']);
        assert.equal(conversions, 2);
    });
});
