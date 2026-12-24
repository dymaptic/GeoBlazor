import { buildJsPredominanceSchemeForMeshGenerated } from './predominanceSchemeForMesh.gb';
import { buildDotNetPredominanceSchemeForMeshGenerated } from './predominanceSchemeForMesh.gb';

export function buildDotNetPredominanceSchemeForMesh(jsObject: any): any {
    return buildDotNetPredominanceSchemeForMeshGenerated(jsObject);
}

export function buildJsPredominanceSchemeForMesh(dotNetObject: any): any {
    return buildJsPredominanceSchemeForMeshGenerated(dotNetObject);
}
