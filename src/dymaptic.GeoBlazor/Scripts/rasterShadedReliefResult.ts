import { buildJsRasterShadedReliefResultGenerated } from './rasterShadedReliefResult.gb';
import { buildDotNetRasterShadedReliefResultGenerated } from './rasterShadedReliefResult.gb';

export function buildDotNetRasterShadedReliefResult(jsObject: any): any {
    return buildDotNetRasterShadedReliefResultGenerated(jsObject);
}

export function buildJsRasterShadedReliefResult(dotNetObject: any): any {
    return buildJsRasterShadedReliefResultGenerated(dotNetObject);
}
