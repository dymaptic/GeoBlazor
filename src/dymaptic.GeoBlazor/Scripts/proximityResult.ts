import { buildJsProximityResultGenerated } from './proximityResult.gb';
import { buildDotNetProximityResultGenerated } from './proximityResult.gb';

export function buildDotNetProximityResult(jsObject: any): any {
    return buildDotNetProximityResultGenerated(jsObject);
}

export function buildJsProximityResult(dotNetObject: any): any {
    return buildJsProximityResultGenerated(dotNetObject);
}
