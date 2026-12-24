// v5: the <arcgis-layer-list> element is an empty <!----> placeholder. The LayerList widget UI
// renders into the view's UI corner (.esri-ui-* > .esri-layer-list). A ListItem panel with
// flowEnabled === false (the GeoBlazor default) renders INLINE and EAGERLY into the
// calcite-list-item's `content-bottom` slot as
//   <div class="esri-layer-list__item-content-bottom"><div class="esri-list-item-panel">…</div></div>
// as soon as panel.open === true and panel.disabled === false, so no user interaction is required.
// Verified against @arcgis/core 4.33.14 widgets/LayerList/LayerListItem.js and ListItemPanel.js.
// The legend is created asynchronously (dynamic import of Legend.js), so poll rather than sample once:
// the C#-side Polly retry re-renders the whole test and cannot be used as a wait.

const PANEL_SELECTOR = '.esri-list-item-panel';
const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

function deepQueryAll(root, selector, out = [], depth = 0) {
    if (!root || depth > 12) {
        return out;
    }
    root.querySelectorAll?.(selector).forEach(el => {
        if (!out.includes(el)) {
            out.push(el);
        }
    });
    if (root.shadowRoot) {
        deepQueryAll(root.shadowRoot, selector, out, depth + 1);
    }
    for (const el of root.querySelectorAll?.('*') ?? []) {
        if (el.shadowRoot) {
            deepQueryAll(el.shadowRoot, selector, out, depth + 1);
        }
    }
    return out;
}

// innerHTML of an element plus the innerHTML of every (nested) shadow root inside it.
function getDeepHtml(root, depth = 0) {
    if (!root || depth > 12) {
        return '';
    }
    let html = root.innerHTML ?? '';
    if (root.shadowRoot) {
        html += root.shadowRoot.innerHTML;
        for (const el of root.shadowRoot.querySelectorAll('*')) {
            if (el.shadowRoot) {
                html += getDeepHtml(el, depth + 1);
            }
        }
    }
    for (const el of root.querySelectorAll?.('*') ?? []) {
        if (el.shadowRoot) {
            html += getDeepHtml(el, depth + 1);
        }
    }
    return html;
}

function getPanels() {
    return deepQueryAll(document.body, PANEL_SELECTOR);
}

function diagnostics() {
    const widgets = deepQueryAll(document.body, '.esri-layer-list').length;
    const items = deepQueryAll(document.body, 'calcite-list-item').length;
    const panels = getPanels();
    // The panel's own markup is the difference between "the panel rendered nothing" and "the panel
    // rendered something else than expected", which the counts alone cannot tell apart.
    const firstPanelHtml = panels.length > 0 ? getDeepHtml(panels[0]).replace(/\s+/g, ' ').slice(0, 400) : '';
    return `(.esri-layer-list=${widgets}, calcite-list-item=${items}, ${PANEL_SELECTOR}=${panels.length}`
        + `${firstPanelHtml ? `, first panel html=${firstPanelHtml}` : ''})`;
}

// Polls until `predicate(panels)` is truthy; throws with diagnostics on timeout.
async function assertPanelContent(description, predicate) {
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        const panels = getPanels();
        if (panels.length > 0 && predicate(panels)) {
            return 1;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }
    throw new Error(`No ${description} found in any rendered LayerList ListItem panel ${diagnostics()}`);
}

const anyPanelHtmlIncludes = text => panels => panels.some(p => getDeepHtml(p).includes(text));
const anyPanelContains = selector => panels => panels.some(p => deepQueryAll(p, selector).length > 0);

export function assertHasLegends() {
    // The Legend widget root is <div class="esri-legend esri-widget …"> (Legend.js render()).
    return assertPanelContent('legends', anyPanelHtmlIncludes('esri-legend'));
}

export function assertHasStringContent() {
    // string content renders as <div innerHTML={content}> (ListItemPanel._renderContent).
    return assertPanelContent("'Test String Content'", anyPanelHtmlIncludes('Test String Content'));
}

export function assertHasPerItemHtmlContent(methodName, elementIdPrefix) {
    // HTMLElement content is MOVED into the panel via _attachToNode (node.appendChild), and the fixture renders one
    // element per ListItem, so each item's panel holds a node of its own. Finding a div whose id carries the per-item
    // prefix, containing the marker span, inside a rendered panel is what proves the ElementReference arm supplied
    // that element. Searching for the class name instead would also accept a copy of the markup.
    return assertPanelContent(`per-item content element #${elementIdPrefix}*`,
        panels => panels.some(p => deepQueryAll(p, `div[id^="${elementIdPrefix}"]`)
            .some(el => el.id.startsWith(elementIdPrefix) && el.tagName === 'DIV'
                && deepQueryAll(el, 'span.test-html').length > 0)));
}

export function assertHasContainerIdContent(methodName, containerId) {
    // buildJsListItemPanelWidget checks dotNetObject.containerId FIRST and assigns the looked-up
    // DOM element as `panel.content` (falling back to 'legend' only when containerId is absent).
    // ArcGIS then MOVES that element into the panel via _attachToNode, so finding the very same
    // node (matched by its unique id) inside the panel proves `content` is that element. If the
    // containerId branch were skipped, the div would stay put outside the panel.
    return assertPanelContent(`content element #${containerId}`,
        panels => panels.some(p => deepQueryAll(p, `#${containerId}`)
            .some(el => el.id === containerId && el.tagName === 'DIV')));
}

export function assertHasWidgetContent() {
    // v5: a GeoBlazor Widget resolves to its <arcgis-*> element, so ArcGIS takes the
    // `instanceof HTMLElement` branch and appends the element itself. The Search UI renders in the
    // view UI corner, so assert the element is inside the panel - NOT a document-wide 'esri-search',
    // which any SearchWidget on the page would satisfy.
    return assertPanelContent('widget content (arcgis-search)',
        panels => anyPanelContains('arcgis-search')(panels) || anyPanelHtmlIncludes('esri-search')(panels));
}

// Drives the controls a page put inside a LayerList item panel the way a person does, so the
// C# side can assert its @onchange handlers ran with the control's own value. ArcGIS has moved the content
// element into `arcgis-layer-list`'s shadow root by now, which is where both halves of the bug live: a native
// `change` is not composed and never leaves that shadow root, and a composed one arrives retargeted.
function findPanelControl(containerId, selector) {
    for (const panel of getPanels()) {
        for (const container of deepQueryAll(panel, `#${containerId}`)) {
            const control = deepQueryAll(container, selector)[0];
            if (control) {
                // The bug this file's caller covers exists only across a shadow boundary: a native `change`
                // is not composed and a composed one arrives retargeted. If ArcGIS ever renders item panels
                // in the light DOM the relay correctly stands down, the handler fires natively, and the test
                // would go green without exercising anything. Assert the premise instead.
                const root = container.getRootNode();
                if (!(root instanceof ShadowRoot)) {
                    throw new Error(`#${containerId} is not inside a shadow root, so the shadow-boundary `
                        + `defect cannot be exercised (root node: ${root?.nodeName ?? 'none'})`);
                }

                return control;
            }
        }
    }
    throw new Error(`No ${selector} inside #${containerId} in a rendered LayerList panel ${diagnostics()}`);
}

export function changePanelSelect(methodName, containerId, value) {
    const select = findPanelControl(containerId, 'select');
    if (!(select instanceof HTMLSelectElement)) {
        throw new Error(`#${containerId} select is not an HTMLSelectElement`);
    }
    select.value = value;
    // A browser fires `change` for a user selection, and `change` carries no composed flag, so this is the
    // same event the browser would raise - not a hand-composed one that hides the bug.
    select.dispatchEvent(new Event('change', { bubbles: true }));

    return 1;
}

export function typePanelText(methodName, containerId, text) {
    const input = findPanelControl(containerId, 'input[type="text"]');
    if (!(input instanceof HTMLInputElement)) {
        throw new Error(`#${containerId} text input is not an HTMLInputElement`);
    }
    input.focus();
    input.value = text;
    // A browser's `input` event is composed AND bubbling, so it crosses the shadow boundary on its own; the
    // relay only has to correct the retargeted `target`. This is the other half of the fix, and this call is
    // what exercises it outside the Node double.
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));

    return 1;
}

export function togglePanelCheckbox(methodName, containerId) {
    const checkbox = findPanelControl(containerId, 'input[type="checkbox"]');
    // click() is what a person's click does: it flips `checked` and raises input plus change on its own.
    checkbox.click();

    return 1;
}
