import { buildJsDoubleClickEventGenerated } from './doubleClickEvent.gb';
import { buildDotNetDoubleClickEventGenerated } from './doubleClickEvent.gb';

export function buildDotNetDoubleClickEvent(jsObject: any): any {
    return buildDotNetDoubleClickEventGenerated(jsObject);
}

export function buildJsDoubleClickEvent(dotNetObject: any): any {
    return buildJsDoubleClickEventGenerated(dotNetObject);
}
