// Asserts what ArcGIS did with a popup whose title, content, or custom-content creator is a .NET callback, and what
// the browser sent to .NET to get there.
//
// A state-sized polygon is far over the 32 KiB a Blazor Server hub accepts in one message. Before the callbacks sent
// their event as a text-or-stream envelope, the over-sized invocation made the hub close the connection, so the
// proof of the repair has three parts: the serialized argument really is over the limit, the callback's text is
// rendered, and the circuit never went down while that happened.
import { arcGisObjectRefs, deepTextContent } from './testRunner.js';

const HUB_RECEIVE_LIMIT = 32 * 1024;
const MAX_ATTEMPTS = 150;
const ATTEMPT_DELAY_MS = 100;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// Blazor Server tells the page when its connection drops. A WebAssembly or Hybrid host has no circuit, so the
// handler is absent there and the watch is a no-op. Starting the watch also starts the size measurement.
export function watchCircuit(methodName) {
    window.__gbCircuitDrops = 0;
    resetSerializedEvents();
    measureSerializedEvents();

    const handler = globalThis.Blazor?.defaultReconnectionHandler;
    if (!handler || handler.__gbWatched) {
        return;
    }

    const original = handler.onConnectionDown?.bind(handler);
    handler.onConnectionDown = (...args) => {
        window.__gbCircuitDrops++;
        console.error(`GB_CIRCUIT_DOWN: the Blazor connection dropped (drop ${window.__gbCircuitDrops}).`);
        return original?.(...args);
    };
    handler.__gbWatched = true;
}

export function assertCircuitNeverDropped(methodName) {
    if ((window.__gbCircuitDrops ?? 0) > 0) {
        throw new Error(`The Blazor circuit dropped ${window.__gbCircuitDrops} time(s) during '${methodName}'.`);
    }
}

// Records the UTF-8 size of every serialized text that carries polygon rings. Every route a popup callback's event
// takes to .NET (an inline interop argument, or the text-or-stream envelope) is turned into text with
// JSON.stringify first, so this sees the real argument without knowing which library build, code-split chunk, or
// transport produced it. The record is cleared when a popup opens, so the largest text is that opening's argument.
function measureSerializedEvents() {
    if (JSON.stringify.__gbMeasures) {
        return;
    }

    const original = JSON.stringify;
    const encoder = new TextEncoder();
    const measuring = function (...args) {
        const text = original.apply(this, args);
        if (typeof text === 'string' && text.length > 1000) {
            window.__gbSerializedTexts?.push({
                bytes: encoder.encode(text).length,
                rings: text.includes('"rings"'),
                head: text.slice(0, 80)
            });
        }

        return text;
    };
    measuring.__gbMeasures = true;
    JSON.stringify = measuring;
}

function resetSerializedEvents() {
    window.__gbSerializedTexts = [];
}

function largestSerializedPolygon() {
    return Math.max(0, ...(window.__gbSerializedTexts ?? []).filter(t => t.rings).map(t => t.bytes));
}

// Diagnostic only: logs the largest serialized polygon text seen while the last popup opened. It is a global
// JSON.stringify record, so unrelated serialization can inflate it. What proves a size is the assertion in the .NET
// delegate on the coordinates it received.
export function logSerializedEventSize(methodName) {
    console.log(`Largest serialized polygon text in '${methodName}': ${largestSerializedPolygon()} bytes `
        + `(hub receive limit ${HUB_RECEIVE_LIMIT}).`);
}

// Opens the popup for one of the layer's graphics and waits for the expected text to render. A callback whose
// invocation was rejected never renders, so a timeout here names the circuit state and the serialized sizes.
export async function openPopupAndAssertText(methodName, viewId, layerId, graphicIndex, expectedText) {
    const view = arcGisObjectRefs[viewId];
    const layer = arcGisObjectRefs[layerId];
    const graphic = layer?.graphics?.getItemAt(graphicIndex);
    if (!view || !graphic) {
        throw new Error(`View ${viewId} or graphic ${graphicIndex} of layer ${layerId} is not registered.`);
    }

    view.closePopup?.();
    resetSerializedEvents();
    await view.openPopup({ features: [graphic], location: graphic.geometry.extent.center });

    const root = document.getElementById(methodName) ?? document.body;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        if (deepTextContent(root).includes(expectedText) || popupText(view).includes(expectedText)) {
            return;
        }
        await sleep(ATTEMPT_DELAY_MS);
    }

    throw new Error(`The popup never showed '${expectedText}'. Largest serialized polygon: `
        + `${largestSerializedPolygon()} bytes; circuit drops: ${window.__gbCircuitDrops ?? 0}; `
        + `popup title '${popupText(view)}'.`);
}

function popupText(view) {
    const popup = view.popup;
    return `${typeof popup?.title === 'string' ? popup.title : ''} ${popup?.visible ? 'visible' : ''}`;
}

// Waits for text that a .NET callback returned to show up anywhere in the page, shadow roots included. It proves the
// return value made the trip back to ArcGIS and was rendered, not only that the callback ran.
export async function assertPageShowsText(methodName, expectedText) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        if (deepTextContent(document.body).includes(expectedText)) {
            return;
        }
        await sleep(ATTEMPT_DELAY_MS);
    }

    throw new Error(`'${methodName}': the page never showed '${expectedText}'; circuit drops: `
        + `${window.__gbCircuitDrops ?? 0}.`);
}
