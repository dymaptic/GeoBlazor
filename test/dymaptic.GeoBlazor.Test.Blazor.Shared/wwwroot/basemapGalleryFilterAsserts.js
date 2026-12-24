// Asserts what a BasemapGallery did with the basemaps a .NET OnFilterFunction chose, on the page ArcGIS renders.
// The .NET side records every invocation it received; this side reads what ArcGIS kept.
import { arcGisObjectRefs } from './testRunner.js';

const MAX_ATTEMPTS = 150;
const ATTEMPT_DELAY_MS = 100;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// Waits until the gallery's source holds exactly the basemaps the delegate said to keep. A filter whose invocation
// never reached .NET, or whose answer never came back, leaves the source empty or unfiltered.
export async function assertGalleryKeptCount(methodName, galleryId, expectedCount) {
    let seen = -1;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        seen = arcGisObjectRefs[galleryId]?.source?.basemaps?.length ?? -1;
        if (seen === expectedCount) {
            return;
        }
        await sleep(ATTEMPT_DELAY_MS);
    }

    throw new Error(`'${methodName}': the gallery source holds ${seen} basemaps, expected ${expectedCount} `
        + `(circuit drops: ${window.__gbCircuitDrops ?? 0}).`);
}

// Refetches the gallery's basemaps, which runs the .NET filter again for the whole batch on the same circuit.
export async function refreshGallerySource(methodName, galleryId) {
    const source = arcGisObjectRefs[galleryId]?.source;
    if (!source?.refresh) {
        throw new Error(`'${methodName}': gallery ${galleryId} has no refreshable source.`);
    }

    await source.refresh();
}
