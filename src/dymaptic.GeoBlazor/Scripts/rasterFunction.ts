import { buildJsRasterFunctionGenerated } from './rasterFunction.gb';
import { buildDotNetRasterFunctionGenerated } from './rasterFunction.gb';
export function buildJsRasterFunction(dotNetObject: any): any {
    return buildJsRasterFunctionGenerated(dotNetObject);
}     

export function buildDotNetRasterFunction(jsObject: any): any {
    return buildDotNetRasterFunctionGenerated(jsObject);
}
