import { buildJsConvertMeshResultGenerated } from './convertMeshResult.gb';
import { buildDotNetConvertMeshResultGenerated } from './convertMeshResult.gb';

export function buildDotNetConvertMeshResult(jsObject: any): any {
    return buildDotNetConvertMeshResultGenerated(jsObject);
}

export function buildJsConvertMeshResult(dotNetObject: any): any {
    return buildJsConvertMeshResultGenerated(dotNetObject);
}
