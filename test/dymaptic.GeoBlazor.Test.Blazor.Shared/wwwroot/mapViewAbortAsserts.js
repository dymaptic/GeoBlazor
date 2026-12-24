// Regression coverage for aborting a MapView build partway through.
//
// buildArcGisMapView has a dozen `if (abortSignal.aborted) return null;` checkpoints, and every one
// of them used to return without unwinding the GeoBlazor-side registrations the steps before it had
// made. An abort is a re-render or a disposal in almost every real case, and both of those clean up
// or overwrite the state for the same view id, which is why the gap never produced a visible
// symptom. What it does produce is a `dotNetRefs[viewId]` entry holding a DotNetObjectReference, a
// `mapViewInterceptor_<viewId>` log interceptor, and the view's own `arcGisObjectRefs` entry, all
// left behind whenever the abort is followed by neither a disposal nor a rebuild for that id.
//
// Each checkpoint reads `abortSignal.aborted` exactly once, in source order, so a signal that
// starts reporting `aborted` on its Nth read drives the build to the Nth checkpoint. That is what
// makes the defect reproducible here: a real abort only fires while the build is in flight, which a
// test cannot time, while the read count is exact.
import { Core } from "./testRunner.js";

// Checkpoints 1 through 4: after checkConnectivity, after the spatial reference is set, after the
// Map is registered, and after the web component's view is copied and registered. Between them they
// cover every registration an aborted build can leave behind.
//
// Checkpoint 5 is the first that needs a live view: it sits after setEventListeners/setViewEvents,
// and with no view from an `<arcgis-map>` web component there is nothing to wire, so the build
// throws before reaching it. Everything from there to the last checkpoint adds layers, graphics,
// and widgets on top of that same requirement, and the reactive handles those checkpoints register
// are removed by ArcGIS when the view goes, not by this unwind.
const CHECKPOINTS = [1, 2, 3, 4];

// The map container only has to satisfy document.querySelector and checkConnectivity. A plain
// element is deliberate: a real `<arcgis-map>` starts loading a basemap and building its own view
// as soon as it is connected, and a failure in this test would then be about ArcGIS readiness
// rather than about the unwind it is meant to measure. It also means the Map and the view this
// build registers are null and undefined rather than live objects, so the assertions below prove
// the registry entries are gone, not that the objects themselves were released.
function makeMapContainer(componentId) {
    const element = document.createElement('div');
    element.id = `map-container-${componentId}`;
    element.style.width = '1px';
    element.style.height = '1px';
    document.body.appendChild(element);

    return element;
}

function makeAbortingSignal(readToAbort) {
    let reads = 0;

    return {
        get aborted() {
            reads++;

            return reads >= readToAbort;
        },
        addEventListener() {},
        removeEventListener() {}
    };
}

function makePayload(componentId, mapId, dotNetRef) {
    return {
        id: componentId,
        isServer: false,
        eventRateLimitInMilliseconds: 100,
        dotNetComponentReference: dotNetRef,
        spatialReference: null,
        map: {
            id: mapId,
            geoBlazorClassName: 'Map',
            basemap: null,
            arcGISDefaultBasemap: 'arcgis-imagery'
        },
        widgets: [],
        graphics: [],
        rotation: null
    };
}

function interceptorNameFor(componentId) {
    return `mapViewInterceptor_${componentId.replace(/-/g, '_')}`;
}

function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
}

// Removes everything a single pass can leave behind, whichever way that pass ended. The map's own
// registration is included so a second attempt does not inherit a failed first one; the assertions
// above have already run by the time this is called.
function clearRegistrations(componentId, mapId, element) {
    delete Core.dotNetRefs[componentId];
    delete Core.arcGisObjectRefs[componentId];
    delete Core.arcGisObjectRefs[mapId];

    const interceptors = Core.esriConfig.log.interceptors;
    const index = interceptors.findIndex(i => i.name === interceptorNameFor(componentId));

    if (index >= 0) {
        interceptors.splice(index, 1);
    }

    element?.remove();
}

export async function assertAbortedBuildUnwindsRegistrations(methodName) {
    const leaked = [];

    for (const checkpoint of CHECKPOINTS) {
        const componentId = `abort-checkpoint-${checkpoint}-${methodName}`;
        const mapId = `${componentId}-map`;
        const dotNetRef = { invokeMethodAsync: async () => {} };
        const element = makeMapContainer(componentId);

        // The assertion runs under a retry, so a second attempt must not inherit the first one's
        // leftovers and report them as its own leak.
        clearRegistrations(componentId, mapId, null);

        try {
            const result = await Core.buildArcGisMapView(
                makeAbortingSignal(checkpoint), makePayload(componentId, mapId, dotNetRef), componentId, 'map');

            if (result !== null) {
                leaked.push(`checkpoint ${checkpoint} returned a view instead of null`);
            }

            if (Core.esriConfig.log.interceptors.some(i => i.name === interceptorNameFor(componentId))) {
                leaked.push(`checkpoint ${checkpoint} left ${interceptorNameFor(componentId)} registered`);
            }

            if (hasOwn(Core.dotNetRefs, componentId)) {
                leaked.push(`checkpoint ${checkpoint} left dotNetRefs['${componentId}'] registered`);
            }

            if (hasOwn(Core.arcGisObjectRefs, componentId)) {
                leaked.push(`checkpoint ${checkpoint} left arcGisObjectRefs['${componentId}'] registered`);
            }

            // The Map is registered under the map's own id, so it needs its own assertion. Erasing it
            // in the cleanup before this ran would have hidden a build that never dropped it.
            if (hasOwn(Core.arcGisObjectRefs, mapId)) {
                leaked.push(`checkpoint ${checkpoint} left arcGisObjectRefs['${mapId}'] registered`);
            }
        } finally {
            clearRegistrations(componentId, mapId, element);
        }
    }

    if (leaked.length > 0) {
        throw new Error(`An aborted build did not unwind its GeoBlazor-side registrations: ${leaked.join('; ')}.`);
    }
}
