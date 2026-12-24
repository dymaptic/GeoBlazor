import { queryComposed } from './testRunner.js';

// v5: <arcgis-expand> renders the Expand UI itself (a Lit component with an ExpandViewModel) and
// exposes no esri `widgets.Expand` instance — the element's own `content` accessor holds the slotted
// child element, and the slotted children ARE the Expand's content, already in declared order. The
// assertions therefore search the element's subtree rather than a widget's `content` div.
function getExpandElement(methodName) {
    let testDiv = document.getElementById(methodName);
    // ArcGIS reparents elements slotted into <arcgis-map> into its own shadow root, where a plain
    // querySelector inside the test container never looks, so fall back to the composed-tree search
    // the other widget assertions already use.
    let expandElement = testDiv?.querySelector('arcgis-expand') ?? queryComposed('arcgis-expand');
    if (!expandElement) {
        throw new Error('arcgis-expand element does not exist');
    }
    return expandElement;
}

// The slotted child can be a nested <arcgis-*> widget element or a raw HTML node. Both are searched
// through the composed tree, because a nested widget renders its UI in its own shadow root.
function findInContent(methodName, selector) {
    let expandElement = getExpandElement(methodName);
    let hit = expandElement.querySelector(selector);
    if (hit) {
        return hit;
    }
    for (const child of [expandElement, ...expandElement.querySelectorAll('*')]) {
        if (child.shadowRoot) {
            let found = child.shadowRoot.querySelector(selector);
            if (found) {
                return found;
            }
        }
        if (child.matches?.(selector)) {
            return child;
        }
    }
    return null;
}

export function assertContentByTag(methodName, tagName) {
    if (!findInContent(methodName, tagName)) {
        throw new Error(`Child <${tagName}> does not exist in the Expand content`);
    }
}

export function assertContentById(methodName, id) {
    if (!findInContent(methodName, `#${id}`)) {
        throw new Error(`Child element with Id ${id} does not exist`);
    }
}

// Asserts the two elements appear in the Expand in the declared order. The slotted children keep the
// order Razor rendered them in, so document order is the answer; `compareDocumentPosition` is used
// because the two can sit in different trees once a nested widget has rendered.
export function assertContentOrder(methodName, element1Id, element2Id) {
    let first = findInContent(methodName, `#${element1Id}`);
    let second = findInContent(methodName, `#${element2Id}`);
    if (!first || !second) {
        throw new Error(`Expected both #${element1Id} and #${element2Id} in the Expand content, `
            + `found #${element1Id}: ${!!first}, #${element2Id}: ${!!second}`);
    }
    if (!(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        throw new Error(`Elements are out of order: #${element1Id} does not come before #${element2Id}`);
    }
}
