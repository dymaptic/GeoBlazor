import { buildJsRasterMultidimensionalInfoGenerated } from './rasterMultidimensionalInfo.gb';
import { buildDotNetRasterMultidimensionalInfoGenerated } from './rasterMultidimensionalInfo.gb';
export function buildJsRasterMultidimensionalInfo(dotNetObject: any, viewId: string | null): any {
    return buildJsRasterMultidimensionalInfoGenerated(dotNetObject, viewId);
}     

export function buildDotNetRasterMultidimensionalInfo(jsObject: any, viewId: string | null): any {
    return buildDotNetRasterMultidimensionalInfoGenerated(jsObject, viewId);
}
