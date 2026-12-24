import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

// Drives the generated PortalBasemapsSource callbacks and the real resolveGeoBlazorId, the way ArcGIS does:
// `items.map(source.filterFunction)` starts one callback per item at once and gives each the whole array.
//
// The generated wrapper reaches @arcgis/core, which nothing here supplies, so the bundle is built with esbuild and
// every bare import stubbed. The Blazor round trips are simulated: `GetId` answers after a timer, and the handler
// records what .NET would deserialize.

const scriptsDirectory: string = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');

interface Harness {
    buildJsPortalBasemapsSourceGenerated: (dotNetObject: any, layerId: string | null, viewId: string | null) => any;
    buildDotNetBasemap: (jsObject: any, layerId: string | null, viewId: string | null) => Promise<any>;
    gb: any;
}

let temporaryDirectory: string;
let harness: Harness;

before(async () => {
    const globals: any = globalThis;
    globals.HTMLElement = class {};
    globals.window = globalThis;
    globals.document = { querySelector: (): null => null };
    globals.DotNet = { attachReviver: (): void => {}, createJSObjectReference: (x: unknown): unknown => x,
        createJSStreamReference: (bytes: Uint8Array): unknown => ({ bytes }) };

    const { build } = await import('esbuild');
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'callback-batch-'));
    const entry: string = join(temporaryDirectory, 'entry.ts').replace(/\\/g, '/');
    const out: string = join(temporaryDirectory, 'bundle.cjs').replace(/\\/g, '/');
    writeFileSync(entry, `
import { buildJsPortalBasemapsSourceGenerated } from '${scriptsDirectory}portalBasemapsSource.gb';
import { buildDotNetBasemap } from '${scriptsDirectory}basemap';
import * as gb from '${scriptsDirectory}geoBlazor';
(globalThis as any).H = { buildJsPortalBasemapsSourceGenerated, buildDotNetBasemap, gb };
`);
    await build({
        entryPoints: [entry],
        bundle: true,
        format: 'iife',
        platform: 'node',
        outfile: out,
        logLevel: 'silent',
        plugins: [{
            name: 'stub-bare-imports',
            setup(b: any): void {
                b.onResolve({ filter: /.*/ }, (a: any) =>
                    (a.path.startsWith('.') || /^([A-Za-z]:|\/)/.test(a.path) || a.kind === 'entry-point')
                        ? undefined
                        : { path: a.path, namespace: 'stub' });
                b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
                    // The registration module reads `defineCustomElements` from its stub at module-eval time, and a
                    // named import survives esbuild's CommonJS interop only as an own property of the stub.
                    contents: 'module.exports = Object.assign(new Proxy(function(){}, { get: (t, k) => '
                        + 'k === "__esModule" ? false : k === "log" ? { interceptors: [] } : function(){}, '
                        + 'construct: (t, a) => a[0] || {} }), { defineCustomElements: function(){} });',
                    loader: 'js'
                }));
            }
        }]
    });
    createRequire(import.meta.url)(out);
    harness = (globalThis as any).H;
});

after(() => {
    if (temporaryDirectory) {
        rmSync(temporaryDirectory, { recursive: true, force: true });
    }
});

interface Fixture {
    items: any[];
    portal: any;
    // projections of an item that read `thumbnailUrl`, per basemap object
    reads: Map<any, number>;
}

function makeItems(count: number, sharePortal: boolean = true): Fixture {
    const reads: Map<any, number> = new Map<any, number>();
    const makePortal = (k: number): any => ({
        uid: `portal-uid-${k}`, name: `Portal${k}`, url: 'https://www.arcgis.com', loadStatus: 'loaded', loaded: true,
        helperServices: { svc: { url: 'https://x', nested: { a: [1, 2, 3] } } }, featuredGroups: [],
        portalProperties: { a: 1 }
    });
    const portal: any = makePortal(0);
    const items: any[] = Array.from({ length: count }, (_: unknown, i: number) => {
        const item: any = {
            id: `bm${i}`, uid: `bm-uid-${i}`, title: `Basemap ${i}`, spatialReference: { wkid: 102100 },
            style: null, loaded: true, loadStatus: 'loaded',
            portalItem: {
                id: `pi${i}`, uid: `pi-uid-${i}`, title: `Item ${i}`, description: 'd', tags: ['a'],
                portal: sharePortal ? portal : makePortal(i + 1), loaded: true, loadStatus: 'loaded', extent: null
            }
        };
        let thumbnail: string = `https://t/${i}`;
        Object.defineProperty(item, 'thumbnailUrl', {
            enumerable: true,
            get: (): string => {
                reads.set(item, (reads.get(item) ?? 0) + 1);
                return thumbnail;
            },
            set: (value: string): void => {
                thumbnail = value;
            }
        });
        return item;
    });

    return { items, portal, reads };
}

interface Run {
    getIdCalls: Map<string, number>;
    callbacks: { item: any, index: number, array: any[] }[];
    mintedIds: string[];
    wireBytes: number;
}

function resetRegistry(): void {
    for (const key of Object.keys(harness.gb.arcGisObjectRefs)) {
        delete harness.gb.arcGisObjectRefs[key];
    }

    for (const key of Object.keys(harness.gb.jsObjectRefs)) {
        delete harness.gb.jsObjectRefs[key];
    }
}

function attachView(viewId: string, run: Run, options: { failFirstMints?: number, latencyMs?: number } = {}): void {
    let failures: number = options.failFirstMints ?? 0;
    harness.gb.dotNetRefs[viewId] = {
        invokeMethodAsync: async (method: string): Promise<string> => {
            assert.equal(method, 'GetId');
            run.getIdCalls.set(viewId, (run.getIdCalls.get(viewId) ?? 0) + 1);
            await new Promise<void>((resolve) => setTimeout(resolve, options.latencyMs ?? 2));

            if (failures > 0) {
                failures--;
                throw new Error('hub busy');
            }

            const id: string = `${viewId}-gid-${run.mintedIds.length + 1}`;
            run.mintedIds.push(id);

            return id;
        }
    };
}

function makeSource(run: Run, viewId: string | null,
    result: (index: number) => boolean = (i: number): boolean => i % 2 === 0): any {
    // The handler receives one serialized argument (the callback transport): the text when it fits under the
    // threshold, otherwise a stream reference over the same bytes. .NET reads either back as the same values.
    const argumentText = (argument: any): string =>
        argument.json ?? new TextDecoder().decode(argument.stream.bytes);
    const readArgument = (argument: any): any => JSON.parse(argumentText(argument));
    const dotNetObject: any = {
        hasFilterFunction: true,
        hasUpdateBasemapsCallback: true,
        dotNetComponentReference: {
            invokeMethodAsync: async (method: string, argument: any): Promise<any> => {
                if (method === 'OnJsFilterFunction') {
                    const { item, index, array } = readArgument(argument);
                    run.wireBytes += argumentText(argument).length;
                    run.callbacks.push({ item, index, array });

                    return result(index);
                }

                if (method === 'OnJsUpdateBasemapsCallback') {
                    run.callbacks.push({ item: null, index: -1, array: readArgument(argument) });

                    return null;
                }

                throw new Error(`unexpected ${method}`);
            }
        }
    };

    return harness.buildJsPortalBasemapsSourceGenerated(dotNetObject, null, viewId);
}

function newRun(): Run {
    return { getIdCalls: new Map<string, number>(), callbacks: [], mintedIds: [], wireBytes: 0 };
}

const totalReads = (fixture: Fixture): number => [...fixture.reads.values()].reduce((a: number, b: number) => a + b, 0);

// reads of thumbnailUrl one projection of one basemap makes, measured rather than assumed
async function readsPerProjection(): Promise<number> {
    resetRegistry();
    const run: Run = newRun();
    attachView('probe', run, { latencyMs: 0 });
    const fixture: Fixture = makeItems(1);
    await harness.buildDotNetBasemap(fixture.items[0], null, 'probe');

    return totalReads(fixture);
}

describe('PortalBasemapsSource.filterFunction through the generated wrapper', () => {
    it('projects each basemap once for N concurrent callbacks and mints each object one id', async () => {
        const perProjection: number = await readsPerProjection();
        assert.ok(perProjection > 0, 'the probe must observe the projection');

        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(33);
        const source: any = await makeSource(run, 'view1');

        const results: boolean[] = await Promise.all(fixture.items.map(source.filterFunction));

        // per-invocation return values survive: callback i answered i % 2 === 0
        assert.deepEqual(results, fixture.items.map((_: unknown, i: number) => i % 2 === 0));
        assert.equal(run.callbacks.length, 33);
        assert.equal(totalReads(fixture), 33 * perProjection, 'N basemaps project N times in total, not N * (N + 1)');
        // 33 basemaps, 33 portal items, and the one portal they share
        assert.equal(run.getIdCalls.get('view1'), 67);
        assert.equal(new Set(run.mintedIds).size, 67);
    });

    it('hands every callback its own item and index with the complete array in order and the same ids', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(12);
        const source: any = await makeSource(run, 'view1');

        await Promise.all(fixture.items.map(source.filterFunction));

        const reference: any[] = [];
        for (const item of fixture.items) {
            reference.push(JSON.parse(JSON.stringify(await harness.buildDotNetBasemap(item, null, 'view1'))));
        }

        for (const callback of run.callbacks) {
            assert.equal(callback.item.title, `Basemap ${callback.index}`);
            assert.equal(callback.array.length, 12);
            assert.deepEqual(callback.array.map((b: any) => b.title), fixture.items.map((i: any) => i.title));
            // the item is the array's entry at its own index: same object identity, same id
            assert.deepEqual(callback.item, callback.array[callback.index]);
            assert.deepEqual(callback.array, reference);
        }

        const sharedPortalIds: Set<string> = new Set(run.callbacks.flatMap((c) =>
            c.array.map((b: any) => b.portalItem.portal.id)));
        assert.equal(sharedPortalIds.size, 1, 'the shared portal has one id in every projection');
    });

    it('keeps duplicate items and a reordered array exactly as each callback received them', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(3);
        const [a, b, c] = fixture.items;
        const source: any = await makeSource(run, 'view1');

        const duplicated: any[] = [a, b, a, c, b];
        await Promise.all(duplicated.map(source.filterFunction));

        for (const callback of run.callbacks) {
            assert.deepEqual(callback.array.map((x: any) => x.title),
                ['Basemap 0', 'Basemap 1', 'Basemap 0', 'Basemap 2', 'Basemap 1']);
            assert.equal(callback.item.title, duplicated[callback.index].title);
        }

        assert.equal(totalReads(fixture), 3 * (await readsPerProjection()));

        run.callbacks.length = 0;
        const reversed: any[] = [c, b, a];
        await Promise.all(reversed.map(source.filterFunction));

        for (const callback of run.callbacks) {
            assert.deepEqual(callback.array.map((x: any) => x.title), ['Basemap 2', 'Basemap 1', 'Basemap 0']);
            assert.equal(callback.item.title, reversed[callback.index].title);
        }
    });

    it('projects fresh state for a call that starts after the batch settled', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(4);
        const source: any = await makeSource(run, 'view1');

        await Promise.all(fixture.items.map(source.filterFunction));
        fixture.items[2].title = 'Renamed';
        run.callbacks.length = 0;
        await source.filterFunction(fixture.items[0], 0, fixture.items);

        assert.equal(run.callbacks[0].array[2].title, 'Renamed', 'no projection outlives the callbacks that shared it');
    });

    it('lets a callback that starts mid-batch see the array as it is then', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(3);
        const extra: any = makeItems(4).items[3];
        const source: any = await makeSource(run, 'view1');

        const pending: Promise<boolean>[] = fixture.items.map(source.filterFunction);
        fixture.items.push(extra);
        pending.push(source.filterFunction(extra, 3, fixture.items));
        await Promise.all(pending);

        const late: any = run.callbacks.find((c) => c.index === 3);
        assert.equal(late.array.length, 4);
        assert.equal(late.item.title, 'Basemap 3');
    });

    it('keeps two views, and two owners on one array, apart', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('viewA', run);
        attachView('viewB', run);
        const fixture: Fixture = makeItems(5);
        const sourceA: any = await makeSource(run, 'viewA');
        const sourceB: any = await makeSource(run, 'viewB');

        await Promise.all([
            ...fixture.items.map(sourceA.filterFunction),
            ...fixture.items.map(sourceB.filterFunction)
        ]);

        // the registry already answers an object one view minted, so the second view only mints what the first
        // had not finished: no callback inherited an id minted through another view, and none lost its answer
        assert.ok(run.callbacks.every((c) => c.array.length === 5 && typeof c.item.id === 'string'));
        assert.ok(run.callbacks.every((c) => c.array.every((b: any) => typeof b.id === 'string' && b.id.length > 0)));
        assert.ok((run.getIdCalls.get('viewA') ?? 0) >= 1);
    });

    it('leaves a failed id mint to the callbacks that waited on it and retries on the next call', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run, { failFirstMints: 1 });
        const fixture: Fixture = makeItems(3);
        const source: any = await makeSource(run, 'view1');
        const errors: unknown[][] = [];
        const original: typeof console.error = console.error;
        console.error = (...args: unknown[]): void => {
            errors.push(args);
        };

        try {
            const results: boolean[] = await Promise.all(fixture.items.map(source.filterFunction));
            assert.equal(results.length, 3);
        } finally {
            console.error = original;
        }

        assert.equal(errors.length, 1, 'one failed GetId is logged once, as it was before');

        // the object whose mint failed has no id yet, so a later call mints it again
        const callsBefore: number = run.getIdCalls.get('view1') ?? 0;
        run.callbacks.length = 0;
        await source.filterFunction(fixture.items[0], 0, fixture.items);
        assert.ok((run.getIdCalls.get('view1') ?? 0) >= callsBefore);
        assert.ok(run.callbacks[0].array.every((b: any) => typeof b.id === 'string' && b.id.length > 0));
    });

    it('rejects only the callbacks whose own projection threw and succeeds on retry', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(4);
        let thrown: boolean = false;
        const bad: any = fixture.items[1];
        const title: string = bad.title;
        Object.defineProperty(bad, 'title', {
            enumerable: true,
            get: (): string => {
                if (!thrown) {
                    thrown = true;
                    throw new Error('read failed once');
                }

                return title;
            }
        });
        const source: any = await makeSource(run, 'view1');

        const settled: PromiseSettledResult<boolean>[] =
            await Promise.allSettled(fixture.items.map(source.filterFunction));

        assert.equal(settled.filter((s) => s.status === 'rejected').length, 1, 'one failed read fails one callback');

        run.callbacks.length = 0;
        await source.filterFunction(fixture.items[0], 0, fixture.items);
        assert.equal(run.callbacks[0].array[1].title, 'Basemap 1', 'a retry converts again; no failure was kept');
    });

    it('still sends the whole array to every callback, which is the remaining quadratic wire traffic', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run, { latencyMs: 0 });
        const small: Fixture = makeItems(10);
        const large: Fixture = makeItems(20);
        const smallRun: Run = run;
        await Promise.all(small.items.map((await makeSource(smallRun, 'view1')).filterFunction));

        resetRegistry();
        const largeRun: Run = newRun();
        attachView('view1', largeRun, { latencyMs: 0 });
        await Promise.all(large.items.map((await makeSource(largeRun, 'view1')).filterFunction));

        // doubling the items about quadruples the bytes: N callbacks each carry N items. This is the contract
        // (full-array callbacks), not a defect of the batch.
        const ratio: number = largeRun.wireBytes / smallRun.wireBytes;
        assert.ok(ratio > 3.5 && ratio < 4.5, `wire bytes grew ${ratio.toFixed(2)}x for 2x items`);
    });
});

describe('PortalBasemapsSource.updateBasemapsCallback through the generated wrapper', () => {
    it('projects the shared array once for callbacks that overlap on it', async () => {
        const perProjection: number = await readsPerProjection();

        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const fixture: Fixture = makeItems(6);
        const source: any = await makeSource(run, 'view1');

        await Promise.all([1, 2, 3].map(() => source.updateBasemapsCallback(fixture.items)));

        assert.equal(totalReads(fixture), 6 * perProjection);
        assert.equal(run.callbacks.length, 3);
        assert.ok(run.callbacks.every((c) => c.array.length === 6));
    });
});

describe('resolveGeoBlazorId', () => {
    it('mints one id for concurrent callers asking about one object through one view', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };

        const ids: (string | null)[] = await Promise.all(
            Array.from({ length: 10 }, () => harness.gb.resolveGeoBlazorId(object, 'view1')));

        assert.equal(run.getIdCalls.get('view1'), 1);
        assert.equal(new Set(ids).size, 1);
        assert.ok(ids[0]);
    });

    it('does not let a caller inherit an answer from another view', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('viewA', run);
        attachView('viewB', run);
        const object: any = { uid: 'x-uid' };

        const [a, b] = await Promise.all([
            harness.gb.resolveGeoBlazorId(object, 'viewA'),
            harness.gb.resolveGeoBlazorId(object, 'viewB')
        ]);

        assert.ok(a.startsWith('viewA-'));
        assert.ok(b.startsWith('viewB-'));
    });

    it('does not keep a failed mint, so the next call asks again', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run, { failFirstMints: 1 });
        const object: any = { uid: 'x-uid' };
        const original: typeof console.error = console.error;
        console.error = (): void => {};

        let first: (string | null)[];
        try {
            first = await Promise.all([
                harness.gb.resolveGeoBlazorId(object, 'view1'),
                harness.gb.resolveGeoBlazorId(object, 'view1')
            ]);
        } finally {
            console.error = original;
        }

        assert.deepEqual(first, [null, null], 'both waiters see the one failed answer, as the registry would have');
        assert.equal(run.getIdCalls.get('view1'), 1);

        const second: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        assert.ok(second);
        assert.equal(run.getIdCalls.get('view1'), 2);
    });

    it('answers from the registry without asking the view', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };
        harness.gb.arcGisObjectRefs['known-id'] = object;

        assert.equal(await harness.gb.resolveGeoBlazorId(object, 'view1'), 'known-id');
        assert.equal(run.getIdCalls.size, 0);
    });

    it('returns null for a missing view or a view whose reference is gone, and never shares a primitive', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);

        assert.equal(await harness.gb.resolveGeoBlazorId({ uid: 'a' }, null), null);
        assert.equal(await harness.gb.resolveGeoBlazorId({ uid: 'a' }, 'gone'), null);

        const [first, second] = await Promise.all([
            harness.gb.resolveGeoBlazorId('text', 'view1'),
            harness.gb.resolveGeoBlazorId('text', 'view1')
        ]);

        assert.notEqual(first, second);
        assert.equal(run.getIdCalls.get('view1'), 2);
    });

    it('hands the same id to a caller that arrives after the mint but before the first caller registers', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };

        const first: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        // the first caller is still awaiting (the dynamic import of a builder) and has not registered the object
        await new Promise<void>((resolve) => setTimeout(resolve, 5));
        const second: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.equal(second, first, 'one object gets one id while its registration is outstanding');
        assert.equal(run.getIdCalls.get('view1'), 1);

        // the first caller registers; the registry now answers and the claim is dropped
        harness.gb.arcGisObjectRefs[first!] = object;
        object.uid = 'x-uid';
        const third: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.equal(third, first);
        assert.equal(run.getIdCalls.get('view1'), 1);
    });

    it('mints fresh for a retry after the first caller failed and unwound its registrations', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };

        const first: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        harness.gb.unwindReadbackRegistrations([first!], 'component-1');
        const retry: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.notEqual(retry, first, 'an unwound id is taken back, so a retry is not handed a dead id');
        assert.equal(run.getIdCalls.get('view1'), 2);
    });

    it('unwinds a minted readback id and keeps a live registration it was also handed', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        // A generated widget readback registers the SDK object and its wrapper, so both registries are seeded.
        const live: any = { uid: 'live-uid' };
        const liveWrapper: any = {};
        harness.gb.arcGisObjectRefs['live-component'] = live;
        harness.gb.jsObjectRefs['live-component'] = liveWrapper;
        const object: any = { uid: 'x-uid' };

        const minted: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        harness.gb.arcGisObjectRefs[minted!] = object;
        harness.gb.jsObjectRefs[minted!] = {};
        harness.gb.unwindReadbackRegistrations([minted!, 'live-component'], 'component-1');

        assert.equal(harness.gb.arcGisObjectRefs[minted!], undefined, 'the minted root object is unwound');
        assert.equal(harness.gb.jsObjectRefs[minted!], undefined, 'the minted root wrapper is unwound');
        assert.equal(harness.gb.arcGisObjectRefs['live-component'], live,
            'an id the readback did not mint belongs to another component and its object stays registered');
        assert.equal(harness.gb.jsObjectRefs['live-component'], liveWrapper,
            'the live component keeps its wrapper too');
    });

    it('does not leak a claim into another view or into a disposed view', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        attachView('view2', run);
        const object: any = { uid: 'x-uid' };

        const first: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        const other: string | null = await harness.gb.resolveGeoBlazorId(object, 'view2');

        assert.notEqual(other, first, 'another view asks its own .NET reference');

        harness.gb.unwindMapComponentRegistrations('view1');
        attachView('view1', run);
        const afterDispose: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.notEqual(afterDispose, first, 'disposing the view drops its claims');
    });

    it('ends the claim when the object is registered, so a later removal cannot leave a dead id behind', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };

        const first: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        harness.gb.registerGeoBlazorObject({ uid: 'other-uid' }, first!);
        delete harness.gb.arcGisObjectRefs[first!];
        delete harness.gb.jsObjectRefs[first!];
        const second: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.notEqual(second, first, 'the id the registration ended is not handed out again');
        assert.equal(run.getIdCalls.get('view1'), 2);
    });

    it('does not leave a dead id claimable when a builder registered it directly and it is later removed', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };

        const first: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        // generated builders register with `arcGisObjectRefs[id] ??= jsObject`, not registerGeoBlazorObject
        harness.gb.arcGisObjectRefs[first!] ??= { uid: 'other-uid' };
        delete harness.gb.arcGisObjectRefs[first!];
        harness.gb.releaseClaimsFor(first!);
        const second: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.notEqual(second, first, 'removing a registered id ends any claim on it');
    });

    it('does not hand an id minted through a replaced view reference to a caller of the new one', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run);
        const object: any = { uid: 'x-uid' };

        const first: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');
        attachView('view1', run);
        const second: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.notEqual(second, first);
        assert.equal(run.getIdCalls.get('view1'), 2);
    });

    it('does not claim an id whose mint finished after its view reference was replaced', async () => {
        resetRegistry();
        const run: Run = newRun();
        attachView('view1', run, { latencyMs: 20 });
        const object: any = { uid: 'x-uid' };

        const pending: Promise<string | null> = harness.gb.resolveGeoBlazorId(object, 'view1');
        attachView('view1', run);
        await pending;
        const next: string | null = await harness.gb.resolveGeoBlazorId(object, 'view1');

        assert.equal(run.getIdCalls.get('view1'), 2, 'the late answer was not kept for the new reference');
        assert.ok(next);
    });
});
