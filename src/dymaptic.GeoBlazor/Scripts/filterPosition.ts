import { buildDotNetFilterPositionGenerated } from './filterPosition.gb';
import { buildJsFilterPositionGenerated } from './filterPosition.gb';

export function buildDotNetFilterPosition(jsObject: any): any {
    return buildDotNetFilterPositionGenerated(jsObject);
}

export function buildJsFilterPosition(dotNetObject: any): any {
    return buildJsFilterPositionGenerated(dotNetObject);
}
