import { buildDotNetPopupContentGenerated } from './popupContent.gb';
import { hasValue } from './arcGisJsInterop';
import { buildDotNetIContent, buildJsIContent } from './iContent';
// override generated code in this file

// PopupContent is a union. UnionConverter writes only the arm that is set, so .NET sends the bare value (a string, or
// one content element with its `type`), never an object keyed by arm name. The generated builder reads arm-named
// keys, finds none on a bare value, and returns `{}`, which ArcGIS renders as "[object Object]".
export async function buildJsPopupContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (typeof dotNetObject === 'string' || dotNetObject instanceof HTMLElement) {
        return dotNetObject;
    }

    if (Array.isArray(dotNetObject) || hasValue(dotNetObject.type)) {
        return Array.isArray(dotNetObject)
            ? await Promise.all(dotNetObject.map(c => buildJsIContent(c, layerId, viewId)))
            : await buildJsIContent(dotNetObject, layerId, viewId);
    }

    const { buildJsPopupContentGenerated } = await import('./popupContent.gb');
    return await buildJsPopupContentGenerated(dotNetObject, layerId, viewId);
}

// The reverse direction: hand back the bare arm value, which UnionConverter reads into the matching arm.
export function buildDotNetPopupContent(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    if (typeof jsObject === 'string') {
        return jsObject;
    }

    if (hasValue(jsObject.type)) {
        return buildDotNetIContent(jsObject);
    }

    return buildDotNetPopupContentGenerated(jsObject);
}
