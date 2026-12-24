import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Run the real GraphicsLayerWrapper.remove/removeAll/removeMany methods from graphicsLayer.ts against doubles.
// The wrapper is where a C# removal enters the per-layer sync chain; the tests pin that each method routes its
// removal through the awaited helpers instead of touching only the JavaScript layer and C# state.
const source: string = readFileSync(new URL('../graphicsLayer.ts', import.meta.url), 'utf8');
const graphicSource: string = readFileSync(new URL('../graphic.ts', import.meta.url), 'utf8');

function extractMethod(name: string): string {
    const marker: string = `async ${name}(`;
    const start: number = source.indexOf(marker);
    assert.notEqual(start, -1, `${name} is still declared in graphicsLayer.ts`);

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
    return source.slice(start, index);
}

function extractGraphicFunction(name: string, exported = true): string {
    const prefix: string = exported ? 'export function ' : 'function ';
    const start: number = graphicSource.indexOf(`${prefix}${name}(`);
    assert.notEqual(start, -1, `${name} is still declared in graphic.ts`);

    let depth = 0;
    let index = graphicSource.indexOf('{', graphicSource.indexOf(')', start));

    for (let i = index; i < graphicSource.length; i++) {
        if (graphicSource[i] === '{') depth++;
        else if (graphicSource[i] === '}') {
            depth--;

            if (depth === 0) {
                index = i + 1;
                break;
            }
        }
    }

    assert.equal(depth, 0, `${name} was extracted to a balanced body`);
    return graphicSource.slice(start, index).replace(prefix, 'function ');
}

async function flushPromises(): Promise<void> {
    for (let i = 0; i < 10; i++) {
        await Promise.resolve();
    }
}

function harness(options: {gate?: boolean, pending?: boolean} = {}) {
    const calls: string[] = [];
    const removed: any[] = [];
    const cleared: string[][] = [];
    let releaseRemoval: (() => void) | undefined;
    const removalGate = new Promise<void>(resolve => {
        releaseRemoval = resolve;
    });

    const layer = {
        remove(graphic: any): void {
            calls.push(`layer.remove:${graphic?.id}`);
        },
        removeAll(): void {
            calls.push('layer.removeAll');
        },
        removeMany(graphics: any[]): void {
            calls.push(`layer.removeMany:${graphics.map(g => g?.id).join(',')}`);
        }
    };

    const context: any = {
        hasPendingGraphicsSync: (): boolean => options.pending ?? true,
        removeGraphicsFromJs: async (ids: string[], layerId: string | null, viewId: string | null): Promise<void> => {
            calls.push(`removeGraphicsFromJs:${ids.join(',')}:${layerId}:${viewId}`);
            removed.push({ids, layerId, viewId});
            if (options.gate && removed.length === 1) {
                await removalGate;
            }
        },
        clearGraphicsFromJs: async (layerId: string | null, viewId: string | null): Promise<void> => {
            calls.push(`clearGraphicsFromJs:${layerId}:${viewId}`);
            cleared.push([layerId!, viewId!]);
        },
        graphicsRefs: {'layer-1': {'graphic-1': {id: 'graphic-1'}, 'graphic-2': {id: 'graphic-2'}}},
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        lookupJsGraphicById: (id: string): any => id === 'graphic-1' || id === 'graphic-2' ? {id} : null
    };

    const methods = [extractMethod('remove'), extractMethod('removeAll'), extractMethod('removeMany')].join('\n');
    const classSource = stripTypeScriptTypes(`class Wrapper {\n${methods}\n}`);
    runInNewContext(`${classSource}\nthis.Wrapper = Wrapper;`, context);
    const wrapper = new context.Wrapper();
    wrapper.layer = layer;
    wrapper.geoBlazorId = 'layer-1';
    wrapper.viewId = 'view-1';

    return {
        wrapper,
        calls,
        removed,
        cleared,
        graphicsRefs: context.graphicsRefs,
        releaseRemoval: (): void => releaseRemoval?.()
    };
}

it('remove removes the live graphic and awaits the ordered removal notification', async () => {
    const {wrapper, calls, removed, graphicsRefs, releaseRemoval} = harness({gate: true});
    let done = false;
    const pending = wrapper.remove({id: 'graphic-1'}).then(() => {
        done = true;
    });

    await flushPromises();
    assert.equal(done, false, 'remove must wait for the ordered notification');

    releaseRemoval();
    await pending;

    assert.equal(done, true);
    assert.deepEqual(calls, [
        'layer.remove:graphic-1',
        'removeGraphicsFromJs:graphic-1:layer-1:view-1'
    ]);
    assert.equal(removed.length, 1);
    assert.equal('graphic-1' in graphicsRefs['layer-1'], false, 'the removed graphic leaves graphicsRefs');
});

it('removeMany drops missing graphics and notifies every requested id', async () => {
    const {wrapper, calls, removed, graphicsRefs} = harness();

    await wrapper.removeMany([{id: 'graphic-1'}, {id: 'collected'}, {id: 'graphic-2'}]);

    assert.deepEqual(calls, [
        'layer.removeMany:graphic-1,graphic-2',
        'removeGraphicsFromJs:graphic-1,collected,graphic-2:layer-1:view-1'
    ]);
    assert.equal(JSON.stringify(removed[0].ids), JSON.stringify(['graphic-1', 'collected', 'graphic-2']));
    assert.deepEqual(Object.keys(graphicsRefs['layer-1']), [], 'removed ids leave graphicsRefs');
});

it('removeAll clears the layer and awaits the ordered clear', async () => {
    const {wrapper, calls, cleared, graphicsRefs} = harness();

    await wrapper.removeAll();

    assert.deepEqual(calls, ['layer.removeAll', 'clearGraphicsFromJs:layer-1:view-1']);
    assert.equal(cleared.length, 1);
    assert.deepEqual(Object.keys(graphicsRefs['layer-1']), [], 'removeAll drops the layer references');
});

it('remove defers the C# unregister behind a registration already pending in the shared sync chain', async () => {
    const calls: string[] = [];
    let releaseRegistration: (() => void) | undefined;
    const registrationGate = new Promise<void>(resolve => {
        releaseRegistration = resolve;
    });
    let held = true;
    const dotNetRef = {
        invokeMethodAsync: async (methodName: string): Promise<void> => {
            calls.push(methodName);
            if (held) {
                held = false;
                await registrationGate;
            }
        }
    };
    const context: any = {
        dotNetRefs: {'view-1': dotNetRef},
        graphicsSyncChains: new Map<string, Promise<void>>(),
        pendingGraphicsSync: new Map<string, number>(),
        graphicsSyncBatchSize: 200,
        graphicsRefs: {'layer-1': {'graphic-1': {id: 'graphic-1'}}},
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        lookupJsGraphicById: (id: string): any => id === 'graphic-1' ? {id} : null,
        buildGraphicsSyncArgument: (dotNetGraphic: any): any => dotNetGraphic,
        console
    };

    const combined = [
        extractGraphicFunction('invokeGraphicsSync', false),
        extractGraphicFunction('hasPendingGraphicsSync'),
        extractGraphicFunction('notifyGraphicsFromJs'),
        extractGraphicFunction('removeGraphicsFromJs'),
        `class Wrapper {\n${extractMethod('remove')}\n}`
    ].join('\n');
    runInNewContext(`${stripTypeScriptTypes(combined)}\nthis.Wrapper = Wrapper; this.notifyGraphicsFromJs = notifyGraphicsFromJs; this.hasPendingGraphicsSync = hasPendingGraphicsSync;`, context);

    const wrapper = new context.Wrapper();
    wrapper.layer = {
        remove: (graphic: any): void => {
            calls.push(`layer.remove:${graphic.id}`);
        }
    };
    wrapper.geoBlazorId = 'layer-1';
    wrapper.viewId = 'view-1';

    assert.equal(context.notifyGraphicsFromJs([{id: 'graphic-1'}], 'layer-1', 'view-1'), true);
    await flushPromises();
    assert.deepEqual(calls, ['RegisterGraphicFromJs'], 'the registration is in flight');

    let removalDone = false;
    const removal = wrapper.remove({id: 'graphic-1'}).then(() => {
        removalDone = true;
    });
    await flushPromises();
    assert.equal(removalDone, false, 'remove waits for the pending registration');
    assert.deepEqual(calls, ['RegisterGraphicFromJs', 'layer.remove:graphic-1']);

    releaseRegistration?.();
    await removal;

    assert.equal(removalDone, true);
    assert.deepEqual(calls, [
        'RegisterGraphicFromJs',
        'layer.remove:graphic-1',
        'UnregisterGraphicsFromJs'
    ]);
});

it('skips the ordered callback when the layer sync chain is idle', async () => {
    const {wrapper, calls, removed, cleared, graphicsRefs} = harness({pending: false});

    await wrapper.remove({id: 'graphic-1'});
    await wrapper.removeMany([{id: 'graphic-2'}]);
    await wrapper.removeAll();

    assert.deepEqual(calls, [
        'layer.remove:graphic-1',
        'layer.removeMany:graphic-2',
        'layer.removeAll'
    ]);
    assert.deepEqual(removed, []);
    assert.deepEqual(cleared, []);
    assert.equal('graphic-1' in graphicsRefs['layer-1'], false);
    assert.deepEqual(Object.keys(graphicsRefs['layer-1']), []);
});
