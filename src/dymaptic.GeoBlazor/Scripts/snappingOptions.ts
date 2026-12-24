import { buildJsSnappingOptionsGenerated } from './snappingOptions.gb';
import { buildDotNetSnappingOptionsGenerated } from './snappingOptions.gb';
export function buildJsSnappingOptions(dotNetObject: any): any {
    return buildJsSnappingOptionsGenerated(dotNetObject);
}     

export function buildDotNetSnappingOptions(jsObject: any): any {
    return buildDotNetSnappingOptionsGenerated(jsObject);
}
