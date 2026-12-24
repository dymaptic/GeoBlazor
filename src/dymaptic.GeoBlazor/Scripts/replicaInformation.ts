import { buildDotNetReplicaInformationGenerated } from './replicaInformation.gb';
import { buildJsReplicaInformationGenerated } from './replicaInformation.gb';

export function buildDotNetReplicaInformation(jsObject: any): any {
    return buildDotNetReplicaInformationGenerated(jsObject);
}

export function buildJsReplicaInformation(dotNetObject: any): any {
    return buildJsReplicaInformationGenerated(dotNetObject);
}
