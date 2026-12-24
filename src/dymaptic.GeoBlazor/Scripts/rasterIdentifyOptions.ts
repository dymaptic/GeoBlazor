import { buildDotNetRasterIdentifyOptionsGenerated } from './rasterIdentifyOptions.gb';
import { buildJsRasterIdentifyOptionsGenerated } from './rasterIdentifyOptions.gb';

// override generated code in this file
export function buildJsRasterIdentifyOptions(dotNetObject: any): any {
    return buildJsRasterIdentifyOptionsGenerated(dotNetObject);
}

export function buildDotNetRasterIdentifyOptions(jsObject: any): any {
    return buildDotNetRasterIdentifyOptionsGenerated(jsObject);
}
