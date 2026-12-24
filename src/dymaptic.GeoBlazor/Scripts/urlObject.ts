import { buildDotNetUrlObjectGenerated } from './urlObject.gb';
import { buildJsUrlObjectGenerated } from './urlObject.gb';

export function buildDotNetUrlObject(jsObject: any): any {
    return buildDotNetUrlObjectGenerated(jsObject);
}

export function buildJsUrlObject(dotNetObject: any): any {
    return buildJsUrlObjectGenerated(dotNetObject);
}
