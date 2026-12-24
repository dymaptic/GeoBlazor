import { hasValue } from './geoBlazor';
import {
    buildDotNetPopupTemplateTitleGenerated,
    buildJsPopupTemplateTitleGenerated
} from './popupTemplateTitle.gb';

// `PopupTemplate.title` is the union `string | Promise<string> | (event) => string` in ArcGIS 5.x: the
// resolved arm IS the string, and the function arm IS the callback. The readback crosses as
// PopupTemplateSerializationRecord, whose Title field is a plain string (`PopupTemplate.ToProtobuf()`
// writes `Title?.Text`), so the resolved arm has to be sent as that string; the generated builder sent
// the C#-side arm wrapper, which left the title empty on the C# side. The write direction needs the
// same unwrapping, because ArcGIS ignores a wrapper object.
export function buildDotNetPopupTemplateTitle(jsObject: any): any {
    if (typeof jsObject === 'string') {
        return jsObject;
    }

    // A title ArcGIS has handed back wrapped in `{ text }`.
    if (hasValue(jsObject?.text) && !hasValue(jsObject.popupTemplateTitlePopupTemplateTitleResolved)) {
        return jsObject.text;
    }

    return buildDotNetPopupTemplateTitleGenerated(jsObject);
}

export async function buildJsPopupTemplateTitle(dotNetObject: any, layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (hasValue(dotNetObject.popupTemplateTitlePopupTemplateTitleResolved)
        && !dotNetObject.hasPopupTemplateTitlePopupTemplateTitleFunction) {
        // The resolved arm is the value itself, not a wrapper object carrying it.
        return dotNetObject.popupTemplateTitlePopupTemplateTitleResolved;
    }

    // The function arm is a callback, so take the one the generated builder wired back out of its
    // wrapper. That builder owns the `OnJsPopupTemplateTitlePopupTemplateTitleFunction` round trip.
    const wrapper = await buildJsPopupTemplateTitleGenerated(dotNetObject, layerId, viewId);

    return wrapper?.popupTemplateTitlePopupTemplateTitleFunction ?? wrapper;
}
