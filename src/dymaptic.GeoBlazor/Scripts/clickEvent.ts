import { hasValue, removeCircularReferences } from './geoBlazor';
import { buildDotNetPoint } from './point';

// ClickEvent is a hand-written [CodeGenerationIgnore] record that merges the ArcGIS ViewClick,
// ViewDoubleClick, ViewHold, ViewImmediateClick and ViewImmediateDoubleClick events, so its
// generated builder is empty and the mapping lives here. `type` is read as ClickEventType in C#.
export function buildDotNetClickEvent(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetClickEvent: any = {};

    if (hasValue(jsObject.type)) {
        dotNetClickEvent.type = jsObject.type;
    }

    if (hasValue(jsObject.mapPoint)) {
        dotNetClickEvent.mapPoint = buildDotNetPoint(jsObject.mapPoint);
    }

    if (hasValue(jsObject.button) && Number.isFinite(jsObject.button)) {
        dotNetClickEvent.button = jsObject.button;
    }

    if (hasValue(jsObject.buttons) && Number.isFinite(jsObject.buttons)) {
        dotNetClickEvent.buttons = jsObject.buttons;
    }

    if (hasValue(jsObject.timestamp) && Number.isFinite(jsObject.timestamp)) {
        dotNetClickEvent.timestamp = jsObject.timestamp;
    }

    if (hasValue(jsObject.x) && Number.isFinite(jsObject.x)) {
        dotNetClickEvent.x = jsObject.x;
    }

    if (hasValue(jsObject.y) && Number.isFinite(jsObject.y)) {
        dotNetClickEvent.y = jsObject.y;
    }

    if (hasValue(jsObject.native)) {
        dotNetClickEvent.native = removeCircularReferences(jsObject.native);
    }

    return dotNetClickEvent;
}

export function buildJsClickEvent(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    const jsClickEvent: any = {};

    for (const prop of ['type', 'button', 'buttons', 'timestamp', 'x', 'y', 'native']) {
        if (hasValue(dotNetObject[prop])) {
            jsClickEvent[prop] = dotNetObject[prop];
        }
    }

    if (hasValue(dotNetObject.mapPoint)) {
        jsClickEvent.mapPoint = dotNetObject.mapPoint;
    }

    return jsClickEvent;
}
