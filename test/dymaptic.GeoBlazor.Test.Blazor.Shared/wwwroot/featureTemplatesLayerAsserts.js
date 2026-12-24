// Asserts that a widget which takes a layer receives the live ArcGIS layer, not the plain object the C# side
// serializes for it.
//
// IFeatureTemplatesLayer lists only SubtypeGroupLayer as a known implementation, so the generated
// buildJsIFeatureTemplatesLayer used to fall through to sanitize(dotNetObject) for every other layer type. The
// <arcgis-feature-templates> element then held a detached DTO: it has no methods, no declaredClass and no
// `types`, so the widget rendered an empty template list.
//
// The signal is therefore the widget's own `layers[0]`: it must be the very object the view's map holds, must
// still be an ArcGIS Layer instance, and must expose the subtypes the template list is built from.
import { getView } from './testRunner.js';

const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

function describe(value) {
    if (value === null || value === undefined) {
        return String(value);
    }
    const declaredClass = value.declaredClass ? ` (${value.declaredClass})` : ' (no declaredClass, so a plain DTO)';
    const typeCount = Array.isArray(value.types) ? `${value.types.length}` : 'no';

    return `an object${declaredClass} with ${typeCount} types`;
}

export async function setSelectedTemplateForReadback(methodName, tagName, widgetId) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const widget = document.getElementById(`widget-component-${widgetId}`);
        const layer = widget?.layers?.[0];

        if (widget && layer) {
            Object.defineProperty(widget, 'selectedTemplate', {
                configurable: true,
                value: { id: 'geoblazor-test-template', label: 'Test template', layer }
            });
            return;
        }

        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(`<${tagName}> did not expose its live layer for selected-template read-back`);
}

export async function assertWidgetLayerIsTheMapsLiveLayer(methodName, tagName, widgetId) {
    const testDiv = document.getElementById(methodName);
    if (!testDiv) {
        throw new Error(`Test container '${methodName}' not found`);
    }

    let failure = 'the assertion never ran';

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const widget = document.getElementById(`widget-component-${widgetId}`);

        if (!widget) {
            failure = `<${tagName}> was not rendered`;
        } else {
            const widgetLayer = widget.layers?.[0];

            if (!widgetLayer) {
                failure = `<${tagName}>.layers[0] was never set`;
            } else {
                const mapLayer = getView(methodName)?.map?.layers?.find(layer => layer.type === 'feature');

                if (!mapLayer) {
                    failure = 'the map holds no feature layer yet';
                } else if (widgetLayer !== mapLayer) {
                    failure = `<${tagName}>.layers[0] is ${describe(widgetLayer)}, not the layer the map holds `
                        + `(${describe(mapLayer)}). The widget was handed a copy instead of the live layer.`;
                } else if (typeof widgetLayer.toJSON !== 'function') {
                    failure = `<${tagName}>.layers[0] is ${describe(widgetLayer)}, which is not an ArcGIS Layer `
                        + 'instance.';
                } else if (!Array.isArray(widgetLayer.types) || widgetLayer.types.length === 0) {
                    failure = `<${tagName}>.layers[0] is ${describe(widgetLayer)}, so the template list has nothing `
                        + 'to render.';
                } else {
                    return;
                }
            }
        }

        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(failure);
}
