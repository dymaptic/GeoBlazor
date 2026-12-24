// Asserts that passing an already-registered component back across interop reuses the live JS
// instance instead of building a second one (geoBlazor.getOrBuildJsComponent). Before that
// wrapper existed, handing a tracked layer to Map.add/Map.remove rebuilt it, so the map ended up
// holding a duplicate object that the .NET side no longer tracked - which is how a WebMap could
// "steal" its own live layers. The signal is the layer collection's size and object identity.
import { getView, arcGisObjectRefs } from "./testRunner.js";

const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

const snapshots = {};

function getRegisteredLayer(layerId) {
    const layer = arcGisObjectRefs[layerId];
    if (!layer) {
        throw new Error(`Layer '${layerId}' is not registered in arcGisObjectRefs`);
    }
    return layer;
}

function getSnapshot(methodName) {
    const snapshot = snapshots[methodName];
    if (!snapshot) {
        throw new Error(`No layer snapshot was taken for '${methodName}'. Call snapshotMapLayers first.`);
    }
    return snapshot;
}

// Waits for the tracked layer to show up in the map, then records the collection and the identity
// of every layer object in it.
export async function snapshotMapLayers(methodName, layerId) {
    const view = getView(methodName);

    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        const layer = arcGisObjectRefs[layerId];
        if (layer && view.map.layers.includes(layer)) {
            snapshots[methodName] = { layers: view.map.layers.toArray(), target: layer };
            return;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(`Layer '${layerId}' was never added to the map's layer collection`);
}

export function assertLayersUnchanged(methodName, layerId) {
    const snapshot = getSnapshot(methodName);
    const view = getView(methodName);
    const items = view.map.layers.toArray();

    if (items.length !== snapshot.layers.length) {
        throw new Error(`Expected the map to still hold ${snapshot.layers.length} layers but found `
            + `${items.length}; a rebuilt duplicate was added instead of reusing the registered instance.`);
    }

    const layer = getRegisteredLayer(layerId);
    if (layer !== snapshot.target) {
        throw new Error(`arcGisObjectRefs['${layerId}'] no longer points at the original JS layer, so the `
            + 'component was rebuilt and re-registered.');
    }

    const matches = items.filter(item => item === layer);
    if (matches.length !== 1) {
        throw new Error(`Expected the registered layer to appear exactly once in map.layers but found `
            + `${matches.length} occurrences.`);
    }

    for (const item of items) {
        if (!snapshot.layers.includes(item)) {
            throw new Error(`map.layers contains a layer object ('${item.title ?? item.id}') that was not `
                + 'there before; a builder created a new JS object for an already-registered component.');
        }
    }
}

export function assertLayerRemoved(methodName, layerId) {
    const snapshot = getSnapshot(methodName);
    const view = getView(methodName);
    const items = view.map.layers.toArray();
    const layer = getRegisteredLayer(layerId);

    if (items.includes(layer)) {
        throw new Error(`The registered layer is still in map.layers after Remove; the removal was applied `
            + 'to a rebuilt copy rather than the live instance.');
    }

    if (items.length !== snapshot.layers.length - 1) {
        throw new Error(`Expected ${snapshot.layers.length - 1} layers after Remove but found ${items.length}.`);
    }
}
