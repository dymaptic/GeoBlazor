import { buildJsImagePointResultGenerated } from './imagePointResult.gb';
import { buildDotNetImagePointResultGenerated } from './imagePointResult.gb';

export function buildDotNetImagePointResult(jsObject: any): any {
    return buildDotNetImagePointResultGenerated(jsObject);
}

export function buildJsImagePointResult(dotNetObject: any): any {
    return buildJsImagePointResultGenerated(dotNetObject);
}
