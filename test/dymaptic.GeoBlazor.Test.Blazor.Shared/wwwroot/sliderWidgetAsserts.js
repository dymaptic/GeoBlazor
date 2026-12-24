// Asserts for SliderWidget relocated into an external container via ContainerId.
// SliderWidget wraps the standalone `<arcgis-slider>` from `@arcgis/common-components` (the element
// moved packages in 5.x and is a plain form control now). It declares no `referenceElement`, so
// there is no view connection for a relocated slider to keep, and an assertion that read one made
// this test fail on a component that never had the property. Two things still have to hold: the
// element renders at a real size once it is moved out of `<arcgis-map>`, and the state GeoBlazor
// wrote onto it survives the move. Both are asserted here; the min/max round trip through C# is
// asserted on the Razor side.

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

export async function assertRelocatedSliderIsSized(methodName, containerId) {
    const testDiv = getTestDiv(methodName);
    const container = testDiv.querySelector(`#${containerId}`);
    if (!container) {
        throw new Error(`External container #${containerId} was not rendered`);
    }

    await waitUntil(() => {
        const slider = container.querySelector('arcgis-slider');
        if (!slider) {
            return `<arcgis-slider> was not relocated into #${containerId}`;
        }
        const rect = slider.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            return null;
        }
        return `Relocated <arcgis-slider> rendered at ${rect.width}x${rect.height}; expected a `
            + 'non-zero size, which is what an uninitialized custom element fails to do.';
    });
}

export async function assertRelocatedSliderKeepsItsValues(methodName, containerId, expectedValues) {
    const testDiv = getTestDiv(methodName);
    if (!testDiv.querySelector(`#${containerId}`)) {
        throw new Error(`External container #${containerId} was not rendered`);
    }

    await waitUntil(() => {
        const slider = testDiv.querySelector(`#${containerId} arcgis-slider`);
        if (!slider) {
            return `<arcgis-slider> was not relocated into #${containerId}`;
        }
        if (!slider.isConnected) {
            return `Relocated <arcgis-slider> in #${containerId} is not connected to the document.`;
        }
        const actual = Array.from(slider.values ?? []);
        if (actual.length !== expectedValues.length
            || actual.some((value, index) => value !== expectedValues[index])) {
            return `Relocated <arcgis-slider> reports values [${actual.join(', ')}]; expected `
                + `[${expectedValues.join(', ')}], so the widget state did not survive the move.`;
        }
        return null;
    });
}
