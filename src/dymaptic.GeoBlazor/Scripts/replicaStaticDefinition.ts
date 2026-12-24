import { buildJsReplicaStaticDefinitionGenerated } from './replicaStaticDefinition.gb';
import { buildDotNetReplicaStaticDefinitionGenerated } from './replicaStaticDefinition.gb';
export function buildDotNetReplicaStaticDefinition(jsObject: any): any {
    return buildDotNetReplicaStaticDefinitionGenerated(jsObject);
}

export function buildJsReplicaStaticDefinition(dotNetObject: any): any {
    return buildJsReplicaStaticDefinitionGenerated(dotNetObject);
}
