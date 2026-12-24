// Camera assertions for scenes whose view spatial reference is projected. A Point in a projected spatial reference
// returns null from its latitude and longitude accessors, so the camera position has to be projected back to WGS84
// before it can be compared with the geographic location a page declared.
//
// This is the complement of goToAsserts.assertViewCenteredOn: view.center is converted by ArcGIS for a MapView,
// while a SceneView camera position keeps the view's own spatial reference.

import { Core, getView } from './testRunner.js';

const MAX_ATTEMPTS = 50;
const ATTEMPT_DELAY_MS = 100;

async function waitUntil(check) {
    let failure = 'assertion never evaluated';
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        failure = await check();
        if (failure === null) {
            return;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }
    throw new Error(failure);
}

export async function assertCameraCenteredOn(methodName, expectedLongitude, expectedLatitude, tolerance) {
    const view = getView(methodName);

    await waitUntil(async () => {
        const position = view.camera?.position;
        if (!position) {
            return 'view.camera.position was null - the camera never reached ArcGIS';
        }

        const geographic = await Core.projectionEngine.project(position, { wkid: 4326 });
        if (!geographic) {
            return 'the camera position could not be projected to WGS84';
        }

        const longitudeOff = Math.abs(geographic.longitude - expectedLongitude);
        const latitudeOff = Math.abs(geographic.latitude - expectedLatitude);
        if (longitudeOff <= tolerance && latitudeOff <= tolerance) {
            return null;
        }

        return `Expected view.camera.position near (${expectedLongitude}, ${expectedLatitude}) +/- ${tolerance} `
            + `but found (${geographic.longitude}, ${geographic.latitude}) in the camera's `
            + `${position.spatialReference?.wkid ?? 'missing'} spatial reference.`;
    });
}

export async function assertCameraSpatialReference(methodName, expectedWkid) {
    const view = getView(methodName);

    await waitUntil(async () => {
        const position = view.camera?.position;
        if (!position) {
            return 'view.camera.position was null - the camera never reached ArcGIS';
        }

        if (position.spatialReference?.wkid !== expectedWkid) {
            return `Expected the camera position in spatial reference ${expectedWkid} but found `
                + `${position.spatialReference?.wkid ?? 'none'}.`;
        }

        return null;
    });
}
