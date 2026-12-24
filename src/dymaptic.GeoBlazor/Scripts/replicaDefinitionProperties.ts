import { buildJsReplicaDefinitionPropertiesGenerated } from './replicaDefinitionProperties.gb';
import { buildDotNetReplicaDefinitionPropertiesGenerated } from './replicaDefinitionProperties.gb';

export function buildDotNetReplicaDefinitionProperties(jsObject: any): any {
    return buildDotNetReplicaDefinitionPropertiesGenerated(jsObject);
}

export function buildJsReplicaDefinitionProperties(dotNetObject: any): any {
    return buildJsReplicaDefinitionPropertiesGenerated(dotNetObject);
}
