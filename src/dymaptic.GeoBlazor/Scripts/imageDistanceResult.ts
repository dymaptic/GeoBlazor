import { buildJsImageDistanceResultGenerated } from './imageDistanceResult.gb';
import { buildDotNetImageDistanceResultGenerated } from './imageDistanceResult.gb';

export function buildDotNetImageDistanceResult(jsObject: any): any {
    return buildDotNetImageDistanceResultGenerated(jsObject);
}

export function buildJsImageDistanceResult(dotNetObject: any): any {
    return buildJsImageDistanceResultGenerated(dotNetObject);
}
