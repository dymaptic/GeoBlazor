import { buildDotNetPopupTemplateContentCreatorGenerated } from './popupTemplateContentCreator.gb';
import { hasValue, resolveRelativeUrls } from './geoBlazor';

export function buildDotNetPopupTemplateContentCreator(jsObject: any): any {
    return buildDotNetPopupTemplateContentCreatorGenerated(jsObject);
}

// CustomContent.creator is a UNION of values -- a string, an HTMLElement, a widget, a promise, or a function.
// ArcGIS assigns whatever the creator resolves to, so the selected member has to be handed over on its own.
// The generated builder returns an object carrying one field per union arm, which ArcGIS silently ignores and
// which is why custom content rendered nothing; the older creator type carried the same defect. The function
// arm is delegated to the generated builder so its [JSInvokable] plumbing
// stays in one place, but only the callback it produces is handed to ArcGIS, never the wrapper object.
export async function buildJsPopupTemplateContentCreator(dotNetObject: any, layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (typeof dotNetObject === 'string') {
        return resolveRelativeUrls(dotNetObject);
    }

    if (hasValue(dotNetObject.popupTemplateContentCreatorString)) {
        return resolveRelativeUrls(dotNetObject.popupTemplateContentCreatorString);
    }

    if (hasValue(dotNetObject.popupTemplateContentCreatorElementReference)) {
        return resolveElementReference(dotNetObject.popupTemplateContentCreatorElementReference);
    }

    if (hasValue(dotNetObject.hasPopupTemplateContentCreatorPopupTemplateContentCreatorFunction)
        && dotNetObject.hasPopupTemplateContentCreatorPopupTemplateContentCreatorFunction) {
        const { buildJsPopupTemplateContentCreatorGenerated } = await import('./popupTemplateContentCreator.gb');
        const generated = await buildJsPopupTemplateContentCreatorGenerated(dotNetObject, layerId, viewId);

        return generated?.popupTemplateContentCreatorPopupTemplateContentCreatorFunction ?? null;
    }

    return null;
}

function resolveElementReference(reference: any): any {
    if (!hasValue(reference)) {
        return null;
    }

    const referenceId = typeof reference === 'string'
        ? reference
        : (reference.gb_element_ref_id ?? reference.__internalId ?? reference.id);

    return hasValue(referenceId)
        ? document.querySelector(`[_bl_${referenceId}]`)
        : null;
}
