import { buildJsLocationSchemeForMeshGenerated } from './locationSchemeForMesh.gb';
import { buildDotNetLocationSchemeForMeshGenerated } from './locationSchemeForMesh.gb';

export function buildDotNetLocationSchemeForMesh(jsObject: any): any {
    return buildDotNetLocationSchemeForMeshGenerated(jsObject);
}

export function buildJsLocationSchemeForMesh(dotNetObject: any): any {
    return buildJsLocationSchemeForMeshGenerated(dotNetObject);
}
