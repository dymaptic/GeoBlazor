import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Run the real graphics removal helpers from graphic.ts against doubles. Registrations for one layer share a chain,
// so a removal queued behind them lands last: a redo resync snapshotted before a removal cannot resurrect the
// graphic in C# after the removal has already been applied.
const source: string = readFileSync(new URL('../graphic.ts', import.meta.url), 'utf8');

function extractFunction(name: string, exported = true): string {
    const prefix: string = exported ? 'export function ' : 'function ';
    const start: number = source.indexOf(`${prefix}${name}(`);
    assert.notEqual(start, -1, `${name} is still declared in graphic.ts`);

    // Walk braces from the body, past the parameter list, so the slice ends at the function's own closing brace.
    let depth = 0;
    let index = source.indexOf('{', source.indexOf(')', start));

    for (let i = index; i < source.length; i++) {
        if (source[i] === '{') depth++;
        else if (source[i] === '}') {
            depth--;

            if (depth === 0) {
                index = i + 1;
                break;
            }
        }
    }

    assert.equal(depth, 0, `${name} was extracted to a balanced body`);
    return stripTypeScriptTypes(source.slice(start, index))
        .replace('export function', 'function');
}

async function flushPromises(): Promise<void> {
    for (let i = 0; i < 100; i++) {
        await Promise.resolve();
    }
}

function harness(options: {viewReady?: boolean} = {}) {
    const calls: Array<{methodName: string, args: any[]}> = [];
    const gate = {release: (): void => {}};
    const firstCall = new Promise<void>(resolve => {
        gate.release = resolve;
    });
    let held = true;
    const dotNetRef = {
        invokeMethodAsync: async (methodName: string, ...args: any[]): Promise<void> => {
            calls.push({methodName, args});
            if (held) {
                held = false;
                await firstCall;
            }
        }
    };

    const context: any = {
        dotNetRefs: options.viewReady === false ? {} : {'view-1': dotNetRef},
        graphicsSyncChains: new Map<string, Promise<void>>(),
        pendingGraphicsSync: new Map<string, number>(),
        graphicsSyncBatchSize: 200,
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        lookupGeoBlazorId: (value: any): string | null => value?.geoBlazorId ?? null,
        buildGraphicsSyncArgument: (dotNetGraphic: any): any => dotNetGraphic,
        console
    };

    const functions = [
        extractFunction('invokeGraphicsSync', false),
        extractFunction('notifyGraphicsFromJs'),
        extractFunction('notifyGraphicsRemovedFromJs'),
        extractFunction('removeGraphicsFromJs'),
        extractFunction('clearGraphicsFromJs'),
        extractFunction('waitForGraphicsSync'),
        extractFunction('resolveGraphicsLayerId')
    ].join('\n');

    runInNewContext(`${functions}
this.notifyGraphicsFromJs = notifyGraphicsFromJs;
this.notifyGraphicsRemovedFromJs = notifyGraphicsRemovedFromJs;
this.removeGraphicsFromJs = removeGraphicsFromJs;
this.clearGraphicsFromJs = clearGraphicsFromJs;
this.waitForGraphicsSync = waitForGraphicsSync;
this.resolveGraphicsLayerId = resolveGraphicsLayerId;`, context);

    return {
        gate,
        calls,
        notifyGraphicsFromJs: context.notifyGraphicsFromJs as (...args: any[]) => boolean,
        notifyGraphicsRemovedFromJs: context.notifyGraphicsRemovedFromJs as (...args: any[]) => boolean,
        removeGraphicsFromJs: context.removeGraphicsFromJs as (...args: any[]) => Promise<void>,
        clearGraphicsFromJs: context.clearGraphicsFromJs as (...args: any[]) => Promise<void>,
        waitForGraphicsSync: context.waitForGraphicsSync as (layerId: string | null) => Promise<void>,
        resolveGraphicsLayerId: context.resolveGraphicsLayerId as
            (component: any, layerId: string | null) => string | null
    };
}

it('queues a removal after a registration already pending for the layer', async () => {
    const {gate, calls, notifyGraphicsFromJs, removeGraphicsFromJs} = harness();

    assert.equal(notifyGraphicsFromJs([{id: 'old'}], 'layer-1', 'view-1'), true);
    let removalDone = false;
    const removal = removeGraphicsFromJs(['old'], 'layer-1', 'view-1').then(() => {
        removalDone = true;
    });

    await flushPromises();
    assert.equal(removalDone, false, 'the removal must wait for the queued registration');

    gate.release();
    await removal;

    assert.equal(removalDone, true);
    assert.deepEqual(calls.map(call => call.methodName),
        ['RegisterGraphicFromJs', 'UnregisterGraphicsFromJs']);
    assert.equal(JSON.stringify(calls[1].args), JSON.stringify(['layer-1', ['old']]));
});

it('queues a clear after a registration already pending for the layer', async () => {
    const {gate, calls, notifyGraphicsFromJs, clearGraphicsFromJs} = harness();

    assert.equal(notifyGraphicsFromJs([{id: 'old'}], 'layer-1', 'view-1'), true);
    const clear = clearGraphicsFromJs('layer-1', 'view-1');

    await flushPromises();
    gate.release();
    await clear;

    assert.deepEqual(calls.map(call => call.methodName),
        ['RegisterGraphicFromJs', 'PruneGraphicsFromJs']);
    assert.equal(JSON.stringify(calls[1].args), JSON.stringify(['layer-1', []]));
});

it('sends nothing when the view reference is not ready', async () => {
    const {calls, removeGraphicsFromJs, clearGraphicsFromJs} = harness({viewReady: false});

    await removeGraphicsFromJs(['old'], 'layer-1', 'view-1');
    await clearGraphicsFromJs('layer-1', 'view-1');

    assert.deepEqual(calls, []);
});

it('sends nothing when there is no layer id', async () => {
    const {calls, removeGraphicsFromJs, clearGraphicsFromJs} = harness();

    await removeGraphicsFromJs(['old'], null, 'view-1');
    await clearGraphicsFromJs(null, 'view-1');

    assert.deepEqual(calls, []);
});

it('batches large removals in order to stay under the SignalR receive limit', async () => {
    const {gate, calls, removeGraphicsFromJs, notifyGraphicsRemovedFromJs} = harness();
    gate.release();
    const ids = Array.from({length: 450}, (_, index) => `id-${index}`);

    await removeGraphicsFromJs(ids, 'layer-1', 'view-1');

    assert.deepEqual(calls.map(call => call.methodName), [
        'UnregisterGraphicsFromJs',
        'UnregisterGraphicsFromJs',
        'UnregisterGraphicsFromJs'
    ]);
    assert.deepEqual(calls.map(call => call.args[1].length), [200, 200, 50]);
    assert.equal(calls[0].args[1][0], 'id-0');
    assert.equal(calls[2].args[1][49], 'id-449');

    calls.length = 0;
    assert.equal(notifyGraphicsRemovedFromJs(ids, 'layer-1', 'view-1'), true);
    await flushPromises();
    assert.deepEqual(calls.map(call => call.args[1].length), [200, 200, 50]);
});

it('waits for a pending registration before a generated event handler runs', async () => {
    const {gate, calls, notifyGraphicsFromJs, waitForGraphicsSync} = harness();

    assert.equal(notifyGraphicsFromJs([{id: 'one'}], 'layer-1', 'view-1'), true);
    let handlerRan = false;
    const waited = waitForGraphicsSync('layer-1').then(() => {
        handlerRan = true;
    });

    await flushPromises();
    assert.equal(handlerRan, false, 'the handler must wait for the queued registration to reach C#');

    gate.release();
    await waited;

    assert.equal(handlerRan, true);
    assert.deepEqual(calls.map(call => call.methodName), ['RegisterGraphicFromJs']);
});

it('does not wait for a layer that has no queued graphics sync', async () => {
    const {waitForGraphicsSync} = harness();

    await waitForGraphicsSync(null);
    await waitForGraphicsSync('other-layer');
});

it('waits on the live layer after a layer is assigned to a widget post-build', async () => {
    const {gate, calls, notifyGraphicsFromJs, waitForGraphicsSync, resolveGraphicsLayerId} = harness();
    const widget: any = {layer: null};

    // Built without a layer: the generated builder captured a null layerId.
    let eventLayerId = resolveGraphicsLayerId(widget, null);
    assert.equal(eventLayerId, null);

    // The app assigns a layer after build; the wrapper queues sync against the live layer's GeoBlazor id.
    widget.layer = {geoBlazorId: 'live-layer'};
    eventLayerId = resolveGraphicsLayerId(widget, null);
    assert.equal(eventLayerId, 'live-layer');

    assert.equal(notifyGraphicsFromJs([{id: 'new-graphic'}], eventLayerId, 'view-1'), true);
    let handlerDone = false;
    const handler = waitForGraphicsSync(eventLayerId).then(() => {
        handlerDone = true;
    });

    await flushPromises();
    assert.equal(handlerDone, false, 'the generated listener must wait for the live layer graphic sync');

    gate.release();
    await handler;

    assert.equal(handlerDone, true);
    assert.deepEqual(calls.map(call => call.methodName), ['RegisterGraphicFromJs']);
    assert.equal(JSON.stringify(calls[0].args[0]), JSON.stringify({id: 'new-graphic'}));
});
