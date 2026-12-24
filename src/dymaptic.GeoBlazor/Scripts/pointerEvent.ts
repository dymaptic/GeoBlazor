import { hasValue, removeCircularReferences } from './geoBlazor';

// PointerEvent is a hand-written [CodeGenerationIgnore] record that merges the five ArcGIS
// ViewPointer*Event types, so its generated builder is empty and the mapping lives here.
// `type` carries the discriminator ("pointer-down"/"pointer-up"/...) that C# reads as PointerEventType.
export function buildDotNetPointerEvent(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetPointerEvent: any = {};

    if (hasValue(jsObject.type)) {
        dotNetPointerEvent.type = jsObject.type;
    }

    if (hasValue(jsObject.button) && Number.isFinite(jsObject.button)) {
        dotNetPointerEvent.button = jsObject.button;
    }

    if (hasValue(jsObject.buttons) && Number.isFinite(jsObject.buttons)) {
        dotNetPointerEvent.buttons = jsObject.buttons;
    }

    if (hasValue(jsObject.pointerId) && Number.isFinite(jsObject.pointerId)) {
        dotNetPointerEvent.pointerId = jsObject.pointerId;
    }

    if (hasValue(jsObject.pointerType)) {
        dotNetPointerEvent.pointerType = jsObject.pointerType;
    }

    if (hasValue(jsObject.timestamp) && Number.isFinite(jsObject.timestamp)) {
        dotNetPointerEvent.timestamp = jsObject.timestamp;
    }

    if (hasValue(jsObject.x) && Number.isFinite(jsObject.x)) {
        dotNetPointerEvent.x = jsObject.x;
    }

    if (hasValue(jsObject.y) && Number.isFinite(jsObject.y)) {
        dotNetPointerEvent.y = jsObject.y;
    }

    if (hasValue(jsObject.native)) {
        dotNetPointerEvent.native = removeCircularReferences(jsObject.native);
    }

    return dotNetPointerEvent;
}

export function buildJsPointerEvent(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    const jsPointerEvent: any = {};

    for (const prop of ['type', 'button', 'buttons', 'pointerId', 'pointerType', 'timestamp', 'x', 'y', 'native']) {
        if (hasValue(dotNetObject[prop])) {
            jsPointerEvent[prop] = dotNetObject[prop];
        }
    }

    return jsPointerEvent;
}
