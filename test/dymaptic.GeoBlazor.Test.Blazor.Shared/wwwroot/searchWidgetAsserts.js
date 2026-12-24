import {queryComposed} from "./testRunner.js";

// `arcgis-search` declares includeDefaultSourcesDisabled as `boolean | SourcesHandler`. In V5 only the handler
// form reached the element, so IncludeDefaultSources="false" fell into AdditionalAttributes and the default
// geocoder was added on top of the configured sources: /search-multi-source listed the World Geocoding Service
// twice and pressing Enter flew to the default hit. The view model is what proves the widget acted
// on the setting; the element property is what proves the parameter reached ArcGIS at all.
export async function assertSearchWidgetExcludesDefaultSources(methodName, expectedSourceCount) {
    const element = findSearchElement(methodName);
    if (!element) {
        throw new Error(`No <arcgis-search> element rendered for ${methodName}`);
    }

    const viewModel = element.viewModel;
    if (!viewModel) {
        throw new Error('The rendered arcgis-search has no viewModel');
    }

    if (viewModel.includeDefaultSources !== false) {
        throw new Error(`search viewModel.includeDefaultSources is ${describe(viewModel.includeDefaultSources)},`
            + ' expected false');
    }

    const allSources = Array.isArray(viewModel.allSources)
        ? viewModel.allSources
        : viewModel.allSources?.toArray?.() ?? [];
    if (allSources.length !== expectedSourceCount) {
        const names = allSources.map(describeSource).join(', ');
        throw new Error(`search viewModel.allSources has ${allSources.length} entries (${names}),`
            + ` expected ${expectedSourceCount}`);
    }

    if (element.includeDefaultSourcesDisabled !== true) {
        const actual = describe(element.includeDefaultSourcesDisabled);
        throw new Error(`arcgis-search.includeDefaultSourcesDisabled is ${actual}, expected true`);
    }
}

function findSearchElement(methodName) {
    const testDiv = document.getElementById(methodName);
    const scoped = walkComposed(testDiv, 'arcgis-search');

    return scoped ?? queryComposed('arcgis-search');
}

function walkComposed(root, selector, depth = 0) {
    if (!root || depth > 6) {
        return null;
    }

    const hit = root.querySelector?.(selector);
    if (hit) {
        return hit;
    }

    for (const element of root.querySelectorAll?.('*') ?? []) {
        if (element.shadowRoot) {
            const found = walkComposed(element.shadowRoot, selector, depth + 1);
            if (found) {
                return found;
            }
        }
    }

    return null;
}

function describeSource(source) {
    return source?.name ?? source?.declaredClass ?? describe(source);
}

function describe(value) {
    return value === undefined ? 'undefined' : JSON.stringify(value);
}
