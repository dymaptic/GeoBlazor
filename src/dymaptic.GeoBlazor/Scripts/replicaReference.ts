import { buildDotNetReplicaReferenceGenerated } from './replicaReference.gb';
import { buildJsReplicaReferenceGenerated } from './replicaReference.gb';

export function buildDotNetReplicaReference(jsObject: any): any {
    return buildDotNetReplicaReferenceGenerated(jsObject);
}

export function buildJsReplicaReference(dotNetObject: any): any {
    return buildJsReplicaReferenceGenerated(dotNetObject);
}
