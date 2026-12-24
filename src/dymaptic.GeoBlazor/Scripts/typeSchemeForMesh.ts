import { buildJsTypeSchemeForMeshGenerated } from './typeSchemeForMesh.gb';
import { buildDotNetTypeSchemeForMeshGenerated } from './typeSchemeForMesh.gb';

export function buildDotNetTypeSchemeForMesh(jsObject: any): any {
    return buildDotNetTypeSchemeForMeshGenerated(jsObject);
}

export function buildJsTypeSchemeForMesh(dotNetObject: any): any {
    return buildJsTypeSchemeForMeshGenerated(dotNetObject);
}
