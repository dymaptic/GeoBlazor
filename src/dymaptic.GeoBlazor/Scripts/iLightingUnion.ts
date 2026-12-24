import { buildDotNetILightingUnionGenerated } from './iLightingUnion.gb';
import { buildJsILightingUnionGenerated } from './iLightingUnion.gb';

export function buildDotNetILightingUnion(jsObject: any): any {
    return buildDotNetILightingUnionGenerated(jsObject);
}

export function buildJsILightingUnion(dotNetObject: any): any {
    return buildJsILightingUnionGenerated(dotNetObject);
}
