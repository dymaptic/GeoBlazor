import { buildJsRasterIdentifyResultGenerated } from './rasterIdentifyResult.gb';
import { buildDotNetRasterIdentifyResultGenerated } from './rasterIdentifyResult.gb';

export function buildJsRasterIdentifyResult(dotNetObject: any): any {
    return buildJsRasterIdentifyResultGenerated(dotNetObject);
}

export function buildDotNetRasterIdentifyResult(jsObject: any): any {
    return buildDotNetRasterIdentifyResultGenerated(jsObject);
}
