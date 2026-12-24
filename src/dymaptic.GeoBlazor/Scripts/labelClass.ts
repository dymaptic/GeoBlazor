import { buildJsLabelClassGenerated } from './labelClass.gb';
import { buildDotNetLabelClassGenerated } from './labelClass.gb';

export function buildDotNetLabelClass(jsObject: any): any {
    return buildDotNetLabelClassGenerated(jsObject);
}

export function buildJsLabelClass(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsLabelClassGenerated(dotNetObject, layerId, viewId);
}
