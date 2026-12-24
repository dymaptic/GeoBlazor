import { buildDotNetRangeValueGenerated } from './rangeValue.gb';
import { buildJsRangeValueGenerated } from './rangeValue.gb';

export function buildDotNetRangeValue(jsObject: any): any {
    return buildDotNetRangeValueGenerated(jsObject);
}

export function buildJsRangeValue(dotNetObject: any): any {
    return buildJsRangeValueGenerated(dotNetObject);
}
