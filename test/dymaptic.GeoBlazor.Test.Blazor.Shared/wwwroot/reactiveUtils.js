// Shadow-DOM-piercing query — v5 ArcGIS widgets are web components whose internals
// may live in nested shadow roots.
function deepQuery(root, selector) {
    if (!root) return null;
    const hit = root.querySelector?.(selector);
    if (hit) return hit;
    if (root.shadowRoot) {
        const r = deepQuery(root.shadowRoot, selector);
        if (r) return r;
    }
    for (const el of root.querySelectorAll?.('*') ?? []) {
        if (el.shadowRoot) {
            const r = deepQuery(el.shadowRoot, selector);
            if (r) return r;
        }
    }
    return null;
}

function deepQueryAll(root, selector, acc = [], depth = 0) {
    if (!root || depth > 10) return acc;
    if (root.querySelectorAll) for (const el of root.querySelectorAll(selector)) acc.push(el);
    for (const el of root.querySelectorAll?.('*') ?? []) if (el.shadowRoot) deepQueryAll(el.shadowRoot, selector, acc, depth + 1);
    if (root.shadowRoot) deepQueryAll(root.shadowRoot, selector, acc, depth + 1);
    return acc;
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitFor(fn, tries = 30, interval = 100) {
    for (let i = 0; i < tries; i++) {
        const v = fn();
        if (v) return v;
        await delay(interval);
    }
    return null;
}

export async function clickOnAddBookmarkButton(methodName) {
    // v5: <arcgis-bookmarks> is an empty placeholder element; the widget UI (add-bookmark FAB
    // and authoring form) renders in the view's UI corner, NOT inside the element. Search the
    // whole document (piercing shadow roots) rather than inside the empty element.
    if (!document.querySelector('arcgis-bookmarks')) {
        throw new Error(`arcgis-bookmarks web component not found`);
    }
    // The button is Calcite's `calcite-fab` with class `add-bookmark-button`, rendered by the
    // arcgis-bookmarks component into its own shadow root (the v4-era
    // `.esri-bookmarks__add-bookmark-button` class no longer exists in 5.x), so pierce shadow roots.
    const addButton = await waitFor(() => deepQuery(document.body, '.add-bookmark-button'));
    if (!addButton) {
        throw new Error(`Add bookmark button not found`);
    }
    addButton.click();

    // The authoring form (a calcite-input plus an "Add" submit button) renders asynchronously.
    // Match the form's own input class: a bare `calcite-input` also matches inputs in every other
    // widget already on the page.
    const input = await waitFor(() => deepQuery(document.body, 'calcite-input.add-bookmark-input'));
    if (!input) {
        throw new Error(`Input box for adding bookmark not found`);
    }
    input.value = 'Test Bookmark';
    const innerInput = input.shadowRoot?.querySelector('input');
    if (innerInput) {
        innerInput.value = 'Test Bookmark';
        innerInput.dispatchEvent(new Event('input', { bubbles: true }));
        innerInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    input.dispatchEvent(new Event('calciteInputInput', { bubbles: true }));
    await delay(100);

    const submitButton = await waitFor(() => {
        const buttons = deepQueryAll(document.body, 'calcite-button');
        return buttons.find(b => (b.textContent ?? '').trim().toLowerCase() === 'add')
            ?? buttons.find(b => /add/i.test((b.textContent ?? '').trim()));
    });
    if (!submitButton) {
        throw new Error(`Submit button for adding bookmark not found`);
    }

    // One click, not two. A `calcite-button` forwards a click on the host element to its internal
    // `<button>`, so clicking both submits the authoring form twice and the widget emits
    // `bookmarks.after-add` twice for a single bookmark. That is what made a listener that was
    // registered once run its handler twice.
    const innerButton = submitButton.shadowRoot?.querySelector('button');

    if (innerButton) {
        innerButton.click();
    } else {
        submitButton.click();
    }
}
