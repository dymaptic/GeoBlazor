import { buildJsRasterStretchRendererGenerated } from './rasterStretchRenderer.gb';
import { buildDotNetRasterStretchRendererGenerated } from './rasterStretchRenderer.gb';
export function buildJsRasterStretchRenderer(dotNetObject: any): any {
    return buildJsRasterStretchRendererGenerated(dotNetObject);
}     

export function buildDotNetRasterStretchRenderer(jsObject: any): any {
    return buildDotNetRasterStretchRendererGenerated(jsObject);
}
