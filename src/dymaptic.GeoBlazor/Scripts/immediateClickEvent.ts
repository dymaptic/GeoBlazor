import { buildJsImmediateClickEventGenerated } from './immediateClickEvent.gb';
import { buildDotNetImmediateClickEventGenerated } from './immediateClickEvent.gb';

export function buildDotNetImmediateClickEvent(jsObject: any): any {
    return buildDotNetImmediateClickEventGenerated(jsObject);
}

export function buildJsImmediateClickEvent(dotNetObject: any): any {
    return buildJsImmediateClickEventGenerated(dotNetObject);
}
