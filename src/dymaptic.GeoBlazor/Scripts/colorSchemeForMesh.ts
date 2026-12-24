import { buildJsColorSchemeForMeshGenerated } from './colorSchemeForMesh.gb';
import { buildDotNetColorSchemeForMeshGenerated } from './colorSchemeForMesh.gb';

export function buildDotNetColorSchemeForMesh(jsObject: any): any {
    return buildDotNetColorSchemeForMeshGenerated(jsObject);
}

export function buildJsColorSchemeForMesh(dotNetObject: any): any {
    return buildJsColorSchemeForMeshGenerated(dotNetObject);
}
