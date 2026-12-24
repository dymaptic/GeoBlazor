import { buildDotNetMeshMaterialMetallicRoughnessGenerated } from './meshMaterialMetallicRoughness.gb';
import { buildJsMeshMaterialMetallicRoughnessGenerated } from './meshMaterialMetallicRoughness.gb';
export function buildJsMeshMaterialMetallicRoughness(dotNetObject: any): any {
    return buildJsMeshMaterialMetallicRoughnessGenerated(dotNetObject);
}

export function buildDotNetMeshMaterialMetallicRoughness(jsObject: any): any {
    return buildDotNetMeshMaterialMetallicRoughnessGenerated(jsObject);
}
