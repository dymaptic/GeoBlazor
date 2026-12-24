import { buildJsRasterMultidimensionalInfoVariableGenerated } from './rasterMultidimensionalInfoVariable.gb';
import { buildDotNetRasterMultidimensionalInfoVariableGenerated } from './rasterMultidimensionalInfoVariable.gb';

export function buildDotNetRasterMultidimensionalInfoVariable(jsObject: any, viewId: string | null): any {
    return buildDotNetRasterMultidimensionalInfoVariableGenerated(jsObject, viewId);
}

export function buildJsRasterMultidimensionalInfoVariable(dotNetObject: any, viewId: string | null): any {
    return buildJsRasterMultidimensionalInfoVariableGenerated(dotNetObject, viewId);
}
