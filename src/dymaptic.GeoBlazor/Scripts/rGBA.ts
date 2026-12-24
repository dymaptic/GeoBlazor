import { buildJsRGBAGenerated } from './rGBA.gb';
import { buildDotNetRGBAGenerated } from './rGBA.gb';

export function buildDotNetRGBA(jsObject: any): any {
    return buildDotNetRGBAGenerated(jsObject);
}

export function buildJsRGBA(dotNetObject: any): any {
    return buildJsRGBAGenerated(dotNetObject);
}
