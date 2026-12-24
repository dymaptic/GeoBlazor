import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// A read-back object can be shared by two live components. The first readback mints its GeoBlazor id and the second
// reuses that id, so the id has two C# holders. Unwinding on the first component's disposal used to drop the
// registration the second component still used. The real resolve, retain, and unwind functions are sliced out of
// geoBlazor.ts and run against the registries they manage, so the holder count is the production one.

interface Harness {
    context: any;
    resolve: (jsObject: any) => Promise<string | null>;
    retain: (ownerId: string, childIds: string[]) => void;
    unwind: (childIds: string[], ownerId: string) => void;
    dispose: (componentId: string, viewId: string) => Promise<void>;
}

function loadHarness(): Harness {
    const source: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');
    const start: number = source.indexOf('export interface MapComponentRegistrationOwner');
    const end: number = source.indexOf('// region Utility Functions', start);
    const body: string = source.slice(start, end).replace(/^export /gm, '');

    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        arcGisObjectRefs: {},
        jsObjectRefs: {},
        dotNetRefs: {},
        popupTemplateRefs: {},
        actionHandlers: {},
        observers: {},
        esriConfig: { log: { interceptors: [] } },
        resolveArcGisComponentElement: (): null => null,
        markGeoBlazorTeardown: (): void => {},
        setTimeout,
        clearTimeout,
        console
    };
    runInNewContext(stripTypeScriptTypes(body), context);
    // The slice defines the production lookup over the indexed registry, which is outside the slice; replace it with
    // the same earliest-match scan over the context's registry.
    context.lookupGeoBlazorId = (jsObject: any): string | null => {
        for (const [id, registered] of Object.entries(context.arcGisObjectRefs)) {
            if (registered === jsObject
                || (registered as any)?.uid !== undefined && (registered as any).uid === jsObject?.uid) {
                return id;
            }
        }

        return null;
    };

    return {
        context,
        resolve: (jsObject: any): Promise<string | null> => context.resolveGeoBlazorId(jsObject, 'view-1'),
        retain: (ownerId: string, childIds: string[]): void =>
            context.retainReadbackRegistrations(ownerId, childIds),
        unwind: (childIds: string[], ownerId: string): void =>
            context.unwindReadbackRegistrations(childIds, ownerId),
        dispose: (componentId: string, viewId: string): Promise<void> =>
            context.disposeMapComponent(componentId, viewId)
    };
}

function attachMintingView(harness: Harness, ids: string[]): void {
    let next: number = 0;
    harness.context.dotNetRefs['view-1'] = {
        invokeMethodAsync: async (): Promise<string> => ids[next++]
    };
}

function registerReadback(harness: Harness, id: string, object: any): void {
    harness.context.arcGisObjectRefs[id] = object;
    harness.context.jsObjectRefs[id] = {};
}

it('keeps a shared read-back id while another live component still holds it', async () => {
    const harness: Harness = loadHarness();
    attachMintingView(harness, ['minted-id']);
    const shared: any = { uid: 'shared-uid' };
    const first: string | null = await harness.resolve(shared);
    registerReadback(harness, first!, shared);

    // the second component's readback finds the first component's registered object and reuses its id
    const second: string | null = await harness.resolve(shared);
    assert.equal(second, first, 'both components read back the same minted id');

    harness.retain('component-a', [first!]);
    harness.retain('component-b', [first!]);

    harness.unwind([first!], 'component-a');
    assert.equal(harness.context.arcGisObjectRefs[first!], shared,
        'disposing the first component leaves the shared registration the second one uses');
    assert.notEqual(harness.context.jsObjectRefs[first!], undefined,
        'the shared wrapper stays registered too');

    harness.unwind([first!], 'component-b');
    assert.equal(harness.context.arcGisObjectRefs[first!], undefined,
        'disposing the last holder unwinds the minted registration');
    assert.equal(harness.context.jsObjectRefs[first!], undefined,
        'the wrapper is unwound with the last holder');
});

it('counts one hold per component even when a component retains the same id more than once', async () => {
    const harness: Harness = loadHarness();
    attachMintingView(harness, ['minted-id']);
    const shared: any = { uid: 'shared-uid' };
    const id: string | null = await harness.resolve(shared);
    registerReadback(harness, id!, shared);

    harness.retain('component-a', [id!]);
    harness.retain('component-a', [id!]);

    harness.unwind([id!], 'component-a');
    assert.equal(harness.context.arcGisObjectRefs[id!], undefined,
        'a component holds an id once, so one disposal releases it');
});

it('keeps an id when a component that never held it releases before the last holder', async () => {
    const harness: Harness = loadHarness();
    attachMintingView(harness, ['minted-id']);
    const shared: any = { uid: 'shared-uid' };
    const id: string | null = await harness.resolve(shared);
    registerReadback(harness, id!, shared);

    harness.retain('component-a', [id!]);
    harness.unwind([id!], 'component-b');
    assert.equal(harness.context.arcGisObjectRefs[id!], shared,
        'a non-holder release cannot unwind an id another live component holds');

    harness.unwind([id!], 'component-a');
    assert.equal(harness.context.arcGisObjectRefs[id!], undefined,
        'the last live holder releases the registration');
});

it('keeps a shared read-back id when its child component is disposed directly', async () => {
    const harness: Harness = loadHarness();
    attachMintingView(harness, ['minted-id']);
    let destroyCalls: number = 0;
    const shared: any = {
        uid: 'shared-uid',
        destroy: (): void => {
            destroyCalls++;
        }
    };
    const id: string | null = await harness.resolve(shared);
    registerReadback(harness, id!, shared);

    harness.retain('component-a', [id!]);
    harness.retain('component-b', [id!]);

    await harness.dispose(id!, 'view-1');
    assert.equal(harness.context.arcGisObjectRefs[id!], shared,
        'disposing the read-back child directly leaves the registration the other holder uses');
    assert.notEqual(harness.context.jsObjectRefs[id!], undefined,
        'the shared wrapper stays registered when the child component is disposed');
    assert.equal(destroyCalls, 0,
        'the shared JS object is not destroyed while another live component still holds it');

    harness.unwind([id!], 'component-a');
    assert.equal(harness.context.arcGisObjectRefs[id!], shared,
        'the remaining holder keeps the registration after the first holder releases it');

    harness.unwind([id!], 'component-b');
    assert.equal(harness.context.arcGisObjectRefs[id!], undefined,
        'the last holder unwinds the registration even after the child component was disposed');
    assert.equal(harness.context.jsObjectRefs[id!], undefined,
        'the shared wrapper is unwound with the last holder');
});

it('cannot wipe every live holder by calling unwind without an owner', async () => {
    const harness: Harness = loadHarness();
    attachMintingView(harness, ['minted-id']);
    const shared: any = { uid: 'shared-uid' };
    const id: string | null = await harness.resolve(shared);
    registerReadback(harness, id!, shared);

    harness.retain('component-a', [id!]);
    // The TypeScript signature requires an owner; an untyped JS caller that omits it must not release
    // the hold the component still has.
    harness.context.unwindReadbackRegistrations([id!]);

    assert.equal(harness.context.arcGisObjectRefs[id!], shared,
        'an ownerless call cannot unwind an id a live component still holds');

    harness.unwind([id!], 'component-a');
    assert.equal(harness.context.arcGisObjectRefs[id!], undefined,
        'the real holder releases the registration');
});
