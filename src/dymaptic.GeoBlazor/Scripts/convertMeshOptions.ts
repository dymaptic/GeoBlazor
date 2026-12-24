import { buildDotNetConvertMeshOptionsGenerated } from './convertMeshOptions.gb';
import { buildJsConvertMeshOptionsGenerated } from './convertMeshOptions.gb';

export function buildDotNetConvertMeshOptions(jsObject: any): any {
    return buildDotNetConvertMeshOptionsGenerated(jsObject);
}

export function buildJsConvertMeshOptions(dotNetObject: any): any {
    return buildJsConvertMeshOptionsGenerated(dotNetObject);
}
