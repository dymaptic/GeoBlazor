import {arcGisObjectRefs} from "./testRunner.js";
import {getView} from "./testRunner.js";


export function assertAllowedFormats(methodName, widgetId, allowedFormats) {
    let printWidget = arcGisObjectRefs[widgetId];
    let actualFormats = printWidget.allowedFormats;
    if (actualFormats.length !== allowedFormats.length) {
        throw new Error(`Expected ${allowedFormats.length} allowed formats, but got ${actualFormats.length}`);
    }
    for (let i = 0; i < allowedFormats.length; i++) {
        if (!actualFormats.includes(allowedFormats[i])) {
            throw new Error(`Expected allowed format ${allowedFormats[i]} not found in actual formats`);
        }
    }
    
    console.log(`${methodName} - Allowed formats assertion passed for widget ${widgetId}`);
    return 1;
}

export function assertAllowedLayouts(methodName, widgetId, allowedLayouts) {
    let printWidget = arcGisObjectRefs[widgetId];
    let actualLayouts = printWidget.allowedLayouts;
    if (actualLayouts.length !== allowedLayouts.length) {
        throw new Error(`Expected ${allowedLayouts.length} allowed layouts, but got ${actualLayouts.length}`);
    }
    for (let i = 0; i < allowedLayouts.length; i++) {
        if (!actualLayouts.includes(allowedLayouts[i])) {
            throw new Error(`Expected allowed layout ${allowedLayouts[i]} not found in actual layouts`);
        }
    }
    
    console.log(`${methodName} - Allowed layouts assertion passed for widget ${widgetId}`);
    return 1;
}

// Shadow-DOM-piercing query-all — the print UI spans two shadow boundaries.
function deepQueryAll(root, selector, acc = [], depth = 0) {
    if (!root || depth > 12) return acc;
    if (root.querySelectorAll) for (const el of root.querySelectorAll(selector)) acc.push(el);
    for (const el of root.querySelectorAll?.('*') ?? []) if (el.shadowRoot) deepQueryAll(el.shadowRoot, selector, acc, depth + 1);
    if (root.shadowRoot) deepQueryAll(root.shadowRoot, selector, acc, depth + 1);
    return acc;
}

export async function clickOnExportButton(methodName) {
    // v5 chain: arcgis-print (light DOM) > calcite-flow(-item) > arcgis-print-main-panel[shadow]
    // > calcite-tabs/tab > arcgis-print-layout-panel[shadow] > arcgis-print-export-button (light
    // DOM) > calcite-button. Search the whole document rather than inside <arcgis-print>, whose own
    // subtree can be empty; the legacy v4 button carries the .esri-print__export-button class.
    const findCandidates = () => [
        ...deepQueryAll(document.body, 'arcgis-print-export-button')
            .flatMap(b => deepQueryAll(b, 'calcite-button')),
        ...deepQueryAll(document.body, '.esri-print__export-button')
    ];

    if (!document.querySelector('arcgis-print') && findCandidates().length === 0) {
        throw new Error(`Print widget not found`);
    }

    // arcgis-print only renders a calcite-loader until viewModel.state === "ready", and that state
    // arrives after a round trip to the print service, so poll for an enabled button for up to 30s.
    let exportButton = null;
    for (let i = 0; i < 300; i++) {
        exportButton = findCandidates().find(b => !b.disabled) ?? null;
        if (exportButton) break;
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    if (!exportButton) {
        let printEl = document.querySelector('arcgis-print');
        let state = printEl?.widget?.state ?? printEl?.state;
        let viewModel = printEl?.widget?.viewModel ?? printEl?.viewModel;
        let options = viewModel?.templateOptions ?? printEl?.templateOptions;
        // Count each link of the chain document-wide so a future failure names where it breaks.
        let counts = ['arcgis-print', 'arcgis-print-main-panel', 'arcgis-print-layout-panel',
            'arcgis-print-export-button', 'calcite-button']
            .map(tag => `${tag}=${deepQueryAll(document.body, tag).length}`).join(', ');
        let candidates = findCandidates().map((b, i) => `[${i}] disabled=${b.disabled}`).join(', ');
        let legacyCount = getView(methodName).ui._components
            .filter(c => c.widget?.declaredClass === "esri.widgets.Print").length;
        throw new Error(`Export button not found or still disabled after 30s. `
            + `print state: ${state}, viewModel state: ${viewModel?.state}, viewModel error: ${viewModel?.error}, `
            + `templateOptions layout: ${options?.layout}, layoutItem: ${options?.layoutItem?.id}, `
            + `format: ${options?.format}, arcgis-print childElementCount: ${printEl?.childElementCount}, `
            + `arcgis-print shadowRoot: ${!!printEl?.shadowRoot}, legacy view.ui Print components: ${legacyCount}, `
            + `document-wide counts: ${counts}, export button candidates: ${candidates || 'none'}`);
    }
    exportButton.click();
}

export function assertTemplateOptions(methodName, widgetId) {
    let printWidget = arcGisObjectRefs[widgetId];
    let actualTemplateOptions = printWidget.templateOptions;
    
    if (actualTemplateOptions.copyright !== "xxx xxx") {
        throw new Error(`Expected copyright "xxx xxx", but got "${actualTemplateOptions.copyright}"`);
    }
    
    if (actualTemplateOptions.fileName !== "export") {
        throw new Error(`Expected fileName "export", but got "${actualTemplateOptions.fileName}"`);
    }
    
    if (actualTemplateOptions.dpi !== 600) {
        throw new Error(`Expected dpi 600, but got ${actualTemplateOptions.dpi}`);
    }
    
    console.log(`${methodName} - Template options assertion passed for widget ${widgetId}`);
    return 1;
}