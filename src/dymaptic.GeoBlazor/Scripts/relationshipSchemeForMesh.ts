import { buildJsRelationshipSchemeForMeshGenerated } from './relationshipSchemeForMesh.gb';
import { buildDotNetRelationshipSchemeForMeshGenerated } from './relationshipSchemeForMesh.gb';

export function buildDotNetRelationshipSchemeForMesh(jsObject: any): any {
    return buildDotNetRelationshipSchemeForMeshGenerated(jsObject);
}

export function buildJsRelationshipSchemeForMesh(dotNetObject: any): any {
    return buildJsRelationshipSchemeForMeshGenerated(dotNetObject);
}
