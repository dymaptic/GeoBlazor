/**
 * Assertion functions for ArcGIS map component (web component) widgets.
 * These widgets render as <arcgis-*> custom elements in the DOM instead of
 * being added imperatively via view.ui.add().
 */

/**
 * Assert that a web component widget element exists in the DOM within the test's map container.
 * @param {string} methodName - The test method name (used to find the test container).
 * @param {string} tagName - The web component tag name (e.g., "arcgis-legend", "arcgis-home").
 */
export function assertComponentExists(methodName, tagName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const element = testDiv.querySelector(tagName);
    if (!element) {
        throw new Error(`Web component <${tagName}> does not exist in the DOM`);
    }
}

/**
 * Assert that a web component widget has the correct slot attribute for positioning.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 * @param {string} expectedSlot - The expected slot value (e.g., "top-left", "bottom-right").
 */
export function assertComponentSlot(methodName, tagName, expectedSlot) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const element = testDiv.querySelector(tagName);
    if (!element) {
        throw new Error(`Web component <${tagName}> does not exist in the DOM`);
    }
    const actualSlot = element.getAttribute('slot');
    if (actualSlot !== expectedSlot) {
        throw new Error(`Expected <${tagName}> slot="${expectedSlot}" but got slot="${actualSlot}"`);
    }
}

/**
 * Find a web component widget element inside the test's map container, or throw naming what is missing.
 * @param {string} methodName - The test method name (used to find the test container).
 * @param {string} tagName - The web component tag name (e.g., "arcgis-histogram").
 */
function requireComponent(methodName, tagName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const element = testDiv.querySelector(tagName);
    if (!element) {
        throw new Error(`Web component <${tagName}> does not exist in the DOM`);
    }

    return element;
}

/**
 * Assert that a web component widget has a specific HTML attribute with an expected value.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 * @param {string} attributeName - The HTML attribute name (kebab-case).
 * @param {string} expectedValue - The expected attribute value.
 */
export function assertComponentAttribute(methodName, tagName, attributeName, expectedValue) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const element = testDiv.querySelector(tagName);
    if (!element) {
        throw new Error(`Web component <${tagName}> does not exist in the DOM`);
    }
    const actualValue = element.getAttribute(attributeName);
    if (actualValue !== expectedValue) {
        throw new Error(`Expected <${tagName}> ${attributeName}="${expectedValue}" but got "${actualValue}"`);
    }
}

/**
 * Assert that a web component widget does NOT have a specific HTML attribute.
 * Useful for verifying null/unset properties don't produce attributes.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 * @param {string} attributeName - The HTML attribute name that should be absent.
 */
export function assertComponentAttributeAbsent(methodName, tagName, attributeName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const element = testDiv.querySelector(tagName);
    if (!element) {
        throw new Error(`Web component <${tagName}> does not exist in the DOM`);
    }
    if (element.hasAttribute(attributeName)) {
        throw new Error(`Expected <${tagName}> to NOT have attribute "${attributeName}" but it was present with value "${element.getAttribute(attributeName)}"`);
    }
}

/**
 * Assert a property that arrives on a web component widget as a JavaScript property rather than an attribute.
 * Bins, statistics, and data lines have no attribute to reflect into, so they are only observable this way.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 * @param {string} propertyName - The JavaScript property name (camelCase).
 * @param {*} expectedValue - The expected value, compared with strict equality.
 */
export function assertComponentPropertyValue(methodName, tagName, propertyName, expectedValue) {
    const element = requireComponent(methodName, tagName);
    const actualValue = element[propertyName];
    if (actualValue !== expectedValue) {
        throw new Error(`Expected <${tagName}> ${propertyName} to be ${JSON.stringify(expectedValue)}`
            + ` but got ${JSON.stringify(actualValue)}`);
    }
}

/**
 * Assert the number of entries in an array property of a web component widget.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 * @param {string} propertyName - The JavaScript property name (camelCase).
 * @param {number} expectedCount - The expected number of entries.
 */
export function assertComponentPropertyCount(methodName, tagName, propertyName, expectedCount) {
    const element = requireComponent(methodName, tagName);
    const actualValue = element[propertyName];
    if (!Array.isArray(actualValue)) {
        throw new Error(`Expected <${tagName}> ${propertyName} to be an array of ${expectedCount}`
            + ` but got ${JSON.stringify(actualValue)}`);
    }
    if (actualValue.length !== expectedCount) {
        throw new Error(`Expected <${tagName}> ${propertyName} to hold ${expectedCount}`
            + ` entries but it holds ${actualValue.length}`);
    }
}

/**
 * Assert that a web component widget is nested inside an arcgis-map or arcgis-scene element.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 */
export function assertComponentInsideMapContainer(methodName, tagName) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const element = testDiv.querySelector(tagName);
    if (!element) {
        throw new Error(`Web component <${tagName}> does not exist in the DOM`);
    }
    const mapContainer = element.closest('arcgis-map') || element.closest('arcgis-scene');
    if (!mapContainer) {
        throw new Error(`<${tagName}> is not nested inside an <arcgis-map> or <arcgis-scene> element`);
    }
}

/**
 * Assert that a web component widget actually shows on the page. `display: none` on the element removes it from
 * rendering, so the computed display is the check, not the presence of a `visible` flag. An ancestor that hides it
 * is caught only by `checkVisibility()`, which not every browser implements.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 */
export function assertComponentVisible(methodName, tagName) {
    const element = requireComponent(methodName, tagName);
    const display = window.getComputedStyle(element).display;
    if (element.hidden || display === 'none') {
        throw new Error(`Expected <${tagName}> to be visible but it is hidden ` +
            `(hidden="${element.hidden}", computed display "${display}")`);
    }
    if (typeof element.checkVisibility === 'function' && !element.checkVisibility()) {
        throw new Error(`Expected <${tagName}> to be visible but checkVisibility() reported it hidden`);
    }
}

/**
 * Assert that a web component widget does not show on the page. A component widget renders its own UI inside the
 * element, so hiding it has to leave the element with no rendered box -- either `display: none` or the `hidden`
 * attribute. Checking only the `visible` expando would pass on an element that is still on screen.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 */
export function assertComponentHidden(methodName, tagName) {
    const element = requireComponent(methodName, tagName);
    const display = window.getComputedStyle(element).display;
    if (!element.hidden && display !== 'none') {
        throw new Error(`Expected <${tagName}> to be hidden but it is still rendered ` +
            `(hidden="${element.hidden}", computed display "${display}")`);
    }
    if (typeof element.checkVisibility === 'function' && element.checkVisibility()) {
        throw new Error(`Expected <${tagName}> to be hidden but checkVisibility() reported it visible`);
    }
}

/**
 * Assert that the element carries no own `visible` property, which is what the element visibility path
 * installs. Used in reverse: its absence proves a waiter took the reactiveUtils path instead.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 */
export function assertComponentHasNoOwnVisible(methodName, tagName) {
    const element = requireComponent(methodName, tagName);
    if (Object.prototype.hasOwnProperty.call(element, 'visible')) {
        throw new Error(`Expected <${tagName}> to have no own 'visible' property but it has one`);
    }
}

/**
 * Count the number of web component widget instances of a given tag in the test container.
 * @param {string} methodName - The test method name.
 * @param {string} tagName - The web component tag name.
 * @param {number} expectedCount - The expected number of instances.
 */
export function assertComponentCount(methodName, tagName, expectedCount) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    const elements = testDiv.querySelectorAll(tagName);
    if (elements.length !== expectedCount) {
        throw new Error(`Expected ${expectedCount} <${tagName}> elements but found ${elements.length}`);
    }
}
