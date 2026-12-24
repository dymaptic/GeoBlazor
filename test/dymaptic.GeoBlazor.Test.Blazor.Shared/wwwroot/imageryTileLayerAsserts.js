// Diagnostics for the intermittent view-ready hang on the Albers 102003 imagery configuration. The hang leaves the
// view at scale 0 and resolution 0 with no fatal error, so nothing in the app reports it; the test's own timeout is
// the only signal. This reads the view's state and throws with it, so a loop over the test records the signature
// rather than just "did not render".

function viewOf(methodName) {
    const testDiv = document.getElementById(methodName);

    if (!testDiv) {
        return null;
    }

    const mapContainer = testDiv.getElementsByClassName('map-container')[0];

    if (!mapContainer) {
        return null;
    }

    const viewId = mapContainer.id.replace('map-container-', '');

    return arcGisObjectRefs[viewId] ?? null;
}

export function describeViewState(methodName) {
    const view = viewOf(methodName);
    const element = view?.container?.closest('arcgis-map, arcgis-scene') ?? null;

    if (!view) {
        return `(no view registered for ${methodName})`;
    }

    const signature = {
        elementReady: element?.ready ?? null,
        viewReady: view.ready ?? null,
        scale: view.scale ?? null,
        resolution: view.resolution ?? null,
        zoom: view.zoom ?? null,
        lods: view.constraints?.lods?.length ?? null,
        spatialReference: view.spatialReference?.wkid ?? null,
        updating: view.updating ?? null,
        stationary: view.stationary ?? null,
        fatal: view.fatalError?.message ?? null,
        layers: (view.map?.layers?.toArray?.() ?? []).map(layer => `${layer.type}:${layer.loaded ? 'loaded' : 'loading'}`)
    };

    return JSON.stringify(signature);
}

export function assertViewBecameReady(methodName) {
    const view = viewOf(methodName);

    if (view?.ready === true) {
        return;
    }

    throw new Error(`The view never became ready: ${describeViewState(methodName)}`);
}
