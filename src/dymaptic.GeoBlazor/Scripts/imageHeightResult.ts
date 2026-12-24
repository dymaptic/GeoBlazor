import { buildJsImageHeightResultGenerated } from './imageHeightResult.gb';
import { buildDotNetImageHeightResultGenerated } from './imageHeightResult.gb';

export function buildDotNetImageHeightResult(jsObject: any): any {
    return buildDotNetImageHeightResultGenerated(jsObject);
}

export function buildJsImageHeightResult(dotNetObject: any): any {
    return buildJsImageHeightResultGenerated(dotNetObject);
}
