// Regression coverage for a readback id shared by two live components.
//
// A component readback can hand a C# component an id that `resolveGeoBlazorId` minted for a JavaScript
// object another live component already holds. The second component reuses the id, so unwinding on the
// first component's disposal would take the entry away from the component still using it. C# now names
// the releasing component (`retainReadbackRegistrations` / `unwindReadbackRegistrations` with an owner),
// and these assertions check the registry from both sides: the id survives while one holder remains, and
// it is gone once the last holder is disposed.
//
// The assertions look the shared object up by identity, never by wrapper class name: the Release bundle
// is minified (`minify: isRelease` in esBuild.js), so class names are mangled there.
import { Core } from "./testRunner.js";

const sharedReadbacks = new Map();

function getSharedReadback(methodName) {
    const state = sharedReadbacks.get(methodName);

    if (!state) {
        throw new Error("No shared readback was registered for this test.");
    }

    return state;
}

function assertRegistered(state) {
    const { sharedId, sharedSymbol } = state;

    if (Core.arcGisObjectRefs[sharedId] !== sharedSymbol) {
        throw new Error(`Expected arcGisObjectRefs[${sharedId}] to still hold the shared object.`);
    }

    if (Core.jsObjectRefs[sharedId] !== sharedSymbol) {
        throw new Error(`Expected jsObjectRefs[${sharedId}] to still hold the shared object.`);
    }

    if (Core.lookupGeoBlazorId(sharedSymbol) !== sharedId) {
        throw new Error(`Expected lookupGeoBlazorId to resolve the shared object to ${sharedId}.`);
    }
}

// Mints one id for one JavaScript object and reads it back into two live C# components, matching what two
// components receiving the same read-back object do: the first readback mints the id, the second reuses it.
export async function shareReadback(methodName, firstHolderRef, secondHolderRef, viewId, firstHolderId,
    secondHolderId) {
    const sharedSymbol = { uid: `shared-readback-${methodName}-${Date.now()}` };
    const sharedId = await Core.resolveGeoBlazorId(sharedSymbol, viewId);

    if (!sharedId) {
        throw new Error("resolveGeoBlazorId did not mint an id for the shared readback object.");
    }

    Core.arcGisObjectRefs[sharedId] = sharedSymbol;
    Core.jsObjectRefs[sharedId] = sharedSymbol;

    const payload = holderId => ({
        type: "simple",
        id: holderId,
        symbol: {
            type: "simple-marker",
            id: sharedId
        }
    });

    const firstStream = Core.buildJsStreamReference(payload(firstHolderId));
    const secondStream = Core.buildJsStreamReference(payload(secondHolderId));

    if (!firstStream || !secondStream) {
        throw new Error("Could not build a JSON stream for the shared readback.");
    }

    await firstHolderRef.invokeMethodAsync("OnJsComponentCreated",
        DotNet.createJSObjectReference(sharedSymbol), firstStream);
    await secondHolderRef.invokeMethodAsync("OnJsComponentCreated",
        DotNet.createJSObjectReference(sharedSymbol), secondStream);

    sharedReadbacks.set(methodName, { sharedId, sharedSymbol });
}

export async function assertSharedReadbackStillRegistered(methodName) {
    const state = getSharedReadback(methodName);
    assertRegistered(state);
}

export async function assertSharedReadbackUnwound(methodName) {
    const state = getSharedReadback(methodName);

    if (Object.prototype.hasOwnProperty.call(Core.arcGisObjectRefs, state.sharedId)) {
        throw new Error(`Expected arcGisObjectRefs[${state.sharedId}] to be unwound after the last holder disposed.`);
    }

    if (Object.prototype.hasOwnProperty.call(Core.jsObjectRefs, state.sharedId)) {
        throw new Error(`Expected jsObjectRefs[${state.sharedId}] to be unwound after the last holder disposed.`);
    }

    if (Core.lookupGeoBlazorId(state.sharedSymbol) !== null) {
        throw new Error(`Expected lookupGeoBlazorId to stop resolving the disposed shared object ${state.sharedId}.`);
    }

    sharedReadbacks.delete(methodName);
}
