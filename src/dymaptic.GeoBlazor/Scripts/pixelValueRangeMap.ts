import { buildJsPixelValueRangeMapGenerated } from './pixelValueRangeMap.gb';
import { buildDotNetPixelValueRangeMapGenerated } from './pixelValueRangeMap.gb';

export function buildDotNetPixelValueRangeMap(jsObject: any): any {
    return buildDotNetPixelValueRangeMapGenerated(jsObject);
}

export function buildJsPixelValueRangeMap(dotNetObject: any): any {
    return buildJsPixelValueRangeMapGenerated(dotNetObject);
}
