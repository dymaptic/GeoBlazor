import { buildDotNetUnitRangeGenerated } from './unitRange.gb';
import { buildJsUnitRangeGenerated } from './unitRange.gb';

export function buildDotNetUnitRange(jsObject: any): any {
    return buildDotNetUnitRangeGenerated(jsObject);
}

export function buildJsUnitRange(dotNetObject: any): any {
    return buildJsUnitRangeGenerated(dotNetObject);
}
