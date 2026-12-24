import { buildJsReplicaRelationshipTypeDefinitionGenerated } from './replicaRelationshipTypeDefinition.gb';
import { buildDotNetReplicaRelationshipTypeDefinitionGenerated } from './replicaRelationshipTypeDefinition.gb';
export function buildDotNetReplicaRelationshipTypeDefinition(jsObject: any): any {
    return buildDotNetReplicaRelationshipTypeDefinitionGenerated(jsObject);
}

export function buildJsReplicaRelationshipTypeDefinition(dotNetObject: any): any {
    return buildJsReplicaRelationshipTypeDefinitionGenerated(dotNetObject);
}
