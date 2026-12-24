import {arcGisObjectRefs, getView} from "./testRunner.js";

// ArcGIS rejects anything in PopupTemplate.content that is not a content class or an autocastable object, and a
// rejected value leaves the template without that content. Every element must arrive as a CustomContent whose
// creator resolved to something ArcGIS can render.
export async function assertPopupTemplateHasCustomContent(methodName, layerId, expectedCount, expectedCreatedText) {
    const layer = arcGisObjectRefs[layerId];
    if (!layer) {
        throw new Error(`No ArcGIS layer registered for ${layerId}`);
    }

    let content = layer.popupTemplate?.content;
    if (content instanceof Promise) {
        await content;
        // The builder swaps the resolved array back in, which is what reading the template back depends on.
        content = layer.popupTemplate.content;
    }

    if (!Array.isArray(content)) {
        throw new Error(`PopupTemplate.content is ${describe(content)}, expected an array`);
    }

    if (content.length !== expectedCount) {
        throw new Error(`PopupTemplate.content has ${content.length} elements, expected ${expectedCount}: `
            + content.map(describe).join(', '));
    }

    for (const element of content) {
        if (element?.declaredClass !== 'esri.popup.content.CustomContent') {
            throw new Error(`PopupTemplate.content element is ${describe(element)}, expected a CustomContent`);
        }
    }

    if (content.some(element => element.creator === null || element.creator === undefined)) {
        throw new Error('A CustomContent arrived without a creator. Creators: '
            + content.map(element => describeCreator(element.creator)).join(', '));
    }

    // A function creator must reach .NET and hand back what the C# function returned.
    for (const element of content.filter(e => typeof e.creator === 'function')) {
        const created = await element.creator({graphic: null});
        if (created !== expectedCreatedText) {
            throw new Error(`The creator function returned ${describe(created)}, expected "${expectedCreatedText}"`);
        }
    }
}

// PopupTemplateContent.FromFunction: ArcGIS calls the content function, which must reach .NET and come back as
// content elements.
export async function assertPopupTemplateContentFunctionResolves(methodName, layerId, expectedClass) {
    const content = arcGisObjectRefs[layerId]?.popupTemplate?.content;
    if (typeof content !== 'function') {
        throw new Error(`PopupTemplate.content is ${describe(content)}, expected a function`);
    }

    const resolved = await content({graphic: null});
    if (!Array.isArray(resolved) || resolved.length !== 1 || resolved[0]?.declaredClass !== expectedClass) {
        throw new Error(`The content function resolved to ${Array.isArray(resolved)
            ? resolved.map(describe).join(', ') : describe(resolved)}, expected one ${expectedClass}`);
    }
}

// ArcGIS sanitizes HTML content and blanks any image URL without a protocol, so a relative src must reach the
// rendered popup already resolved against the page. Opens the popup for the layer's first feature and reads the
// image from the composed DOM.
export async function assertPopupImageSourceResolves(methodName, layerId, altText, relativeSource) {
    const layer = arcGisObjectRefs[layerId];
    if (!layer) {
        throw new Error(`No ArcGIS layer registered for ${layerId}`);
    }

    const featureSet = await layer.queryFeatures({where: '1=1', num: 1, outFields: ['*'], returnGeometry: true});
    if (featureSet.features.length === 0) {
        throw new Error(`Layer ${layerId} has no features to open a popup for`);
    }

    await getView(methodName).openPopup({features: [featureSet.features[0]]});

    const expected = new URL(relativeSource, document.baseURI).href;
    let image = null;
    for (let i = 0; i < 150 && !image; i++) {
        image = deepQuery(document, `img[alt="${altText}"]`);
        if (!image) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    if (!image) {
        throw new Error(`Timed out waiting for the popup image with alt text "${altText}" to render`);
    }

    const source = image.getAttribute('src');
    if (source !== expected) {
        throw new Error(`The popup image src is "${source}", expected "${expected}"`);
    }
}

function deepQuery(root, selector, depth = 0) {
    if (!root || depth > 12) {
        return null;
    }

    const hit = root.querySelector?.(selector);
    if (hit) {
        return hit;
    }

    for (const element of root.querySelectorAll?.('*') ?? []) {
        if (element.shadowRoot) {
            const found = deepQuery(element.shadowRoot, selector, depth + 1);
            if (found) {
                return found;
            }
        }
    }

    return null;
}

// The test portal reports rotatorPanels as null; other portals have sent a non-array value.
export async function setRotatorPanelsToAnObject(methodName, layerId) {
    const portal = arcGisObjectRefs[layerId]?.portalItem?.portal;
    if (!portal) {
        throw new Error(`No portal on the portal item of layer ${layerId}`);
    }

    // Portal initializes rotatorPanels to null, so only a loaded portal says what the service really sends. A
    // non-array that carries data would make nulling it a data loss rather than a tolerance.
    await portal.load();
    const loaded = portal.rotatorPanels;
    if (loaded !== null && loaded !== undefined && !Array.isArray(loaded)) {
        throw new Error(`The loaded portal reports rotatorPanels as ${describe(loaded)}`);
    }

    portal.rotatorPanels = {id: 'banner'};
}

function describeCreator(creator) {
    return typeof creator === 'function' ? 'a function' : describe(creator);
}

function describe(value) {
    if (value === null || value === undefined) {
        return String(value);
    }

    if (value instanceof Promise) {
        return 'a Promise';
    }

    if (value instanceof HTMLElement) {
        return `element <${value.tagName.toLowerCase()}>`;
    }

    if (value.declaredClass) {
        return value.declaredClass;
    }

    try {
        return `${typeof value} ${JSON.stringify(value)?.substring(0, 200)}`;
    } catch {
        return `${value.constructor?.name ?? typeof value} with keys ${Object.keys(value).join('/')}`;
    }
}
