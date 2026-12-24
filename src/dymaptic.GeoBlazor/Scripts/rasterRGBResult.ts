import { buildJsRasterRGBResultGenerated } from './rasterRGBResult.gb';
import { buildDotNetRasterRGBResultGenerated } from './rasterRGBResult.gb';

export function buildDotNetRasterRGBResult(jsObject: any): any {
    return buildDotNetRasterRGBResultGenerated(jsObject);
}

export function buildJsRasterRGBResult(dotNetObject: any): any {
    return buildJsRasterRGBResultGenerated(dotNetObject);
}
