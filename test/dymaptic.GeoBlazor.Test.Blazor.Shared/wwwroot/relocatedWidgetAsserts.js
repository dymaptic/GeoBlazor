// Asserts for ArcGIS web-component widgets relocated into an external container via ContainerId.
// Every buildJs<Widget>Generated must set `referenceElement` to the view's #map-container-<viewId>
// element. Without it, an <arcgis-*> element moved out of <arcgis-map> stays an uninitialized
// (display: inline, empty) custom element: its own properties still read back correctly but it
// renders at zero size and is no longer bound to the view. So the regression signal is a non-zero
// bounding rect plus a referenceElement pointing at the map, not the widget's own state.
//
// Written generically over the custom element tag so the same pair of asserts covers every widget
// fixed in "Fix widgets losing their view connection when relocated via ContainerId".

const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

function getTestDiv(methodName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    return testDiv;
}

// Polls until `check` returns null; otherwise throws the last failure message.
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

export async function assertRelocatedWidgetIsSized(methodName, containerId, tagName) {
    const testDiv = getTestDiv(methodName);
    const container = testDiv.querySelector(`#${containerId}`);
    if (!container) {
        throw new Error(`External container #${containerId} was not rendered`);
    }

    await waitUntil(() => {
        const widget = container.querySelector(tagName);
        if (!widget) {
            return `<${tagName}> was not relocated into #${containerId}`;
        }
        const rect = widget.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            return null;
        }
        return `Relocated <${tagName}> rendered at ${rect.width}x${rect.height}; expected a `
            + 'non-zero size (referenceElement was probably never wired to the view container).';
    });
}

export async function assertRelocatedWidgetReferencesView(methodName, containerId, tagName) {
    const testDiv = getTestDiv(methodName);
    const mapElement = testDiv.querySelector('arcgis-map, arcgis-scene');
    if (!mapElement) {
        throw new Error('No <arcgis-map> or <arcgis-scene> element rendered for this test');
    }

    await waitUntil(() => {
        const widget = testDiv.querySelector(`#${containerId} ${tagName}`);
        if (!widget) {
            return `<${tagName}> was not relocated into #${containerId}`;
        }

        // referenceElement accepts either an element or a selector string.
        const reference = typeof widget.referenceElement === 'string'
            ? document.querySelector(widget.referenceElement)
            : widget.referenceElement;

        if (!reference) {
            return `Relocated <${tagName}> has no referenceElement, so it is disconnected from the view.`;
        }
        if (!reference.isSameNode(mapElement)) {
            return `Expected referenceElement to be the view container #${mapElement.id} `
                + `but found <${reference.tagName.toLowerCase()} id="${reference.id}">.`;
        }
        return null;
    });
}
