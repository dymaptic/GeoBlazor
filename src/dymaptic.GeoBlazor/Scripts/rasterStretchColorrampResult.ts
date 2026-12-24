import { buildJsRasterStretchColorrampResultGenerated } from './rasterStretchColorrampResult.gb';
import { buildDotNetRasterStretchColorrampResultGenerated } from './rasterStretchColorrampResult.gb';

export function buildDotNetRasterStretchColorrampResult(jsObject: any): any {
    return buildDotNetRasterStretchColorrampResultGenerated(jsObject);
}

export function buildJsRasterStretchColorrampResult(dotNetObject: any): any {
    return buildJsRasterStretchColorrampResultGenerated(dotNetObject);
}
