import { buildJsImmediateDoubleClickEventGenerated } from './immediateDoubleClickEvent.gb';
import { buildDotNetImmediateDoubleClickEventGenerated } from './immediateDoubleClickEvent.gb';

export function buildDotNetImmediateDoubleClickEvent(jsObject: any): any {
    return buildDotNetImmediateDoubleClickEventGenerated(jsObject);
}

export function buildJsImmediateDoubleClickEvent(dotNetObject: any): any {
    return buildJsImmediateDoubleClickEventGenerated(dotNetObject);
}
