import { buildDotNetConvertMeshGeoreferenceInfoGenerated } from './convertMeshGeoreferenceInfo.gb';
import { buildJsConvertMeshGeoreferenceInfoGenerated } from './convertMeshGeoreferenceInfo.gb';

export function buildDotNetConvertMeshGeoreferenceInfo(jsObject: any): any {
    return buildDotNetConvertMeshGeoreferenceInfoGenerated(jsObject);
}

export function buildJsConvertMeshGeoreferenceInfo(dotNetObject: any): any {
    return buildJsConvertMeshGeoreferenceInfoGenerated(dotNetObject);
}
