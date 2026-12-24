import { buildDotNetReplicasInformationResponseGenerated } from './replicasInformationResponse.gb';
import { buildJsReplicasInformationResponseGenerated } from './replicasInformationResponse.gb';

export function buildDotNetReplicasInformationResponse(jsObject: any): any {
    return buildDotNetReplicasInformationResponseGenerated(jsObject);
}

export function buildJsReplicasInformationResponse(dotNetObject: any): any {
    return buildJsReplicasInformationResponseGenerated(dotNetObject);
}
