import { buildJsTypeUniqueValueInfoGenerated } from './typeUniqueValueInfo.gb';
import { buildDotNetTypeUniqueValueInfoGenerated } from './typeUniqueValueInfo.gb';

export function buildDotNetTypeUniqueValueInfo(jsObject: any): any {
    return buildDotNetTypeUniqueValueInfoGenerated(jsObject);
}

export function buildJsTypeUniqueValueInfo(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsTypeUniqueValueInfoGenerated(dotNetObject, layerId, viewId);
}
