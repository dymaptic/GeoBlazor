import { buildJsReplicaDefinitionGenerated } from './replicaDefinition.gb';
import { buildDotNetReplicaDefinitionGenerated } from './replicaDefinition.gb';
export function buildDotNetReplicaDefinition(jsObject: any): any {
    return buildDotNetReplicaDefinitionGenerated(jsObject);
}

export function buildJsReplicaDefinition(dotNetObject: any): any {
    return buildJsReplicaDefinitionGenerated(dotNetObject);
}
