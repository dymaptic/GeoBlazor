import { buildDotNetMeshMaterialGenerated } from './meshMaterial.gb';
import { buildJsMeshMaterialGenerated } from './meshMaterial.gb';
export function buildJsMeshMaterial(dotNetObject: any): any {
    return buildJsMeshMaterialGenerated(dotNetObject);
}

export function buildDotNetMeshMaterial(jsObject: any): any {
    return buildDotNetMeshMaterialGenerated(jsObject);
}
