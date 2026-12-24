import { buildDotNetRasterSliceValueGenerated } from './rasterSliceValue.gb';
import { buildJsRasterSliceValueGenerated } from './rasterSliceValue.gb';

// override generated code in this file
export function buildJsRasterSliceValue(dotNetObject: any): any {
    return buildJsRasterSliceValueGenerated(dotNetObject);
}

export function buildDotNetRasterSliceValue(jsObject: any): any {
    return buildDotNetRasterSliceValueGenerated(jsObject);
}
