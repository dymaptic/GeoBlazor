// Asserts for View.GoTo target marshalling (buildJsGoToTargetGenerated in goToTarget.gb.ts).
// That builder is a shape-discriminating dispatcher: a string or number[] passes through, a
// typed array maps to geometries/graphics, and a single object routes to buildJsGeometry /
// buildJsViewpoint / buildJsCamera / buildJsGraphic based on which fields it carries. Before
// that rewrite, Point/Graphic targets were marshalled into a flat wrapper object that ArcGIS
// did not understand, so goTo() silently did nothing. Comparing the view's post-goTo center
// against the requested location is therefore the real regression signal - asserting only
// that goTo() resolved would pass against the broken code.

const MAX_ATTEMPTS = 50;
const ATTEMPT_DELAY_MS = 100;

// The <arcgis-map>/<arcgis-scene> element owns the esri View instance that goTo() acts on.
function getView(methodName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const mapElement = testDiv.querySelector('arcgis-map, arcgis-scene');
    if (!mapElement) {
        throw new Error('No <arcgis-map> or <arcgis-scene> element rendered for this test');
    }
    if (!mapElement.view) {
        throw new Error('The map element has no `view` - the map has not finished rendering');
    }
    return mapElement.view;
}

// goTo() can resolve a frame or two before the view settles, so poll. `check` returns null
// when satisfied, or the failure message to report if it never becomes satisfied.
async function waitUntil(check) {
    let failure = 'assertion never evaluated';
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        failure = check();
        if (failure === null) {
            return;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }
    throw new Error(failure);
}

// view.center is in the view's spatial reference (Web Mercator for the default basemaps), so
// compare via the Point's longitude/latitude accessors rather than raw x/y.
export function assertViewCenteredOn(methodName, expectedLongitude, expectedLatitude, tolerance) {
    const view = getView(methodName);
    return waitUntil(() => {
        const center = view.center;
        if (!center) {
            return 'view.center was null after goTo - the target never reached ArcGIS';
        }
        const longitudeOff = Math.abs(center.longitude - expectedLongitude);
        const latitudeOff = Math.abs(center.latitude - expectedLatitude);
        if (longitudeOff <= tolerance && latitudeOff <= tolerance) {
            return null;
        }
        return `Expected view.center near (${expectedLongitude}, ${expectedLatitude}) +/- ${tolerance} `
            + `but found (${center.longitude}, ${center.latitude}) - goTo did not move the view to the target.`;
    });
}

// A camera changes its view center when its tilt alone changes, because a tilt rotates the whole view about the
// camera's position, so `assertViewCenteredOn` cannot prove that a tilt-only update kept the camera where a goTo left
// it. These two calls bracket such an update: the first records the camera's position, the second proves it did not
// move.
const rememberedCameraPositions = new Map();

export function rememberCameraPosition(methodName) {
    const position = getView(methodName).camera?.position;

    if (!position) {
        throw new Error(`No camera position is available for ${methodName}`);
    }

    rememberedCameraPositions.set(methodName, {
        longitude: position.longitude,
        latitude: position.latitude,
        z: position.z
    });
}

export function assertCameraPositionUnchanged(methodName, tolerance = 0.001) {
    const before = rememberedCameraPositions.get(methodName);

    if (!before) {
        throw new Error(`No camera position was recorded for ${methodName}; call rememberCameraPosition first.`);
    }

    const position = getView(methodName).camera?.position;

    if (!position) {
        throw new Error(`No camera position is available for ${methodName}`);
    }

    for (const key of ['longitude', 'latitude', 'z']) {
        if (Math.abs(position[key] - before[key]) > tolerance) {
            throw new Error(`The camera's ${key} moved from ${before[key]} to ${position[key]}, so the render `
                + 'applied the unchanged declared position over where the goTo left the camera.');
        }
    }
}
