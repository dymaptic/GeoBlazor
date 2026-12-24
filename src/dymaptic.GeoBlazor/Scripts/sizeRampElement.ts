import { buildJsSizeRampElementGenerated } from './sizeRampElement.gb';
import { buildDotNetSizeRampElementGenerated } from './sizeRampElement.gb';
export function buildJsSizeRampElement(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSizeRampElementGenerated(dotNetObject, layerId, viewId);
}
export function buildDotNetSizeRampElement(jsObject: any): any {
    return buildDotNetSizeRampElementGenerated(jsObject);
}
