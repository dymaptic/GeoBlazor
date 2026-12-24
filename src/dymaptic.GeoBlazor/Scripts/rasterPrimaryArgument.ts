import { buildJsRasterPrimaryArgumentGenerated } from './rasterPrimaryArgument.gb';
import { buildDotNetRasterPrimaryArgumentGenerated } from './rasterPrimaryArgument.gb';
export function buildDotNetRasterPrimaryArgument(jsObject: any): any {
    return buildDotNetRasterPrimaryArgumentGenerated(jsObject);
}

export function buildJsRasterPrimaryArgument(dotNetObject: any): any {
    return buildJsRasterPrimaryArgumentGenerated(dotNetObject);
}
