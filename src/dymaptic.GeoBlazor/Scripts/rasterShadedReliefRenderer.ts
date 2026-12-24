import { buildJsRasterShadedReliefRendererGenerated } from './rasterShadedReliefRenderer.gb';
import { buildDotNetRasterShadedReliefRendererGenerated } from './rasterShadedReliefRenderer.gb';

export function buildDotNetRasterShadedReliefRenderer(jsObject: any): any {
    return buildDotNetRasterShadedReliefRendererGenerated(jsObject);
}

export function buildJsRasterShadedReliefRenderer(dotNetObject: any): any {
    return buildJsRasterShadedReliefRendererGenerated(dotNetObject);
}
