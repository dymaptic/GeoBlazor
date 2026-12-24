import { buildJsReplicaEntityTypeDefinitionGenerated } from './replicaEntityTypeDefinition.gb';
import { buildDotNetReplicaEntityTypeDefinitionGenerated } from './replicaEntityTypeDefinition.gb';
export function buildDotNetReplicaEntityTypeDefinition(jsObject: any): any {
    return buildDotNetReplicaEntityTypeDefinitionGenerated(jsObject);
}

export function buildJsReplicaEntityTypeDefinition(dotNetObject: any): any {
    return buildJsReplicaEntityTypeDefinitionGenerated(dotNetObject);
}
