// Asserts that handing an already-registered GeoBlazor component back across interop reuses its live JS
// object instead of building a second one. This is what geoBlazor.getOrBuildJsComponent added to the
// Pro-side generated builders: before it, a method parameter typed as a component was rebuilt on every
// call by the concrete builder (buildJsGraphic, buildJsFeatureLayer, buildJsPointCloudLayer, ...), which
// re-registers the new object under the same GeoBlazor id. The .NET side then held a reference to an
// object the map no longer used, and ArcGIS operated on a detached copy.
//
// The signal is plain object identity in arcGisObjectRefs across two calls of the same method.
import { arcGisObjectRefs } from "./testRunner.js";

const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

const snapshots = {};

function getRegisteredComponent(componentId) {
    const component = arcGisObjectRefs[componentId];
    if (!component) {
        throw new Error(`Component '${componentId}' is not registered in arcGisObjectRefs`);
    }
    return component;
}

// Waits for the component's JS twin to appear, then records its identity and declared class. The wait
// covers the builder running inside an interop call that has already returned to .NET.
export async function snapshotRegisteredComponent(methodName, componentId) {
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        const component = arcGisObjectRefs[componentId];
        if (component) {
            snapshots[`${methodName}:${componentId}`] = {
                instance: component,
                declaredClass: component.declaredClass
            };
            return;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(`Component '${componentId}' was never registered in arcGisObjectRefs, so the builder `
        + 'under test never ran.');
}

export function assertRegisteredComponentUnchanged(methodName, componentId) {
    const key = `${methodName}:${componentId}`;
    const snapshot = snapshots[key];
    if (!snapshot) {
        throw new Error(`No snapshot was taken for '${key}'. Call snapshotRegisteredComponent first.`);
    }

    const component = getRegisteredComponent(componentId);

    if (component !== snapshot.instance) {
        throw new Error(`arcGisObjectRefs['${componentId}'] points at a different `
            + `${component.declaredClass ?? 'object'} than before the call; the component was rebuilt and `
            + 're-registered instead of being reused.');
    }

    if (component.declaredClass !== snapshot.declaredClass) {
        throw new Error(`The registered component changed type from '${snapshot.declaredClass}' to `
            + `'${component.declaredClass}'.`);
    }
}
