import { buildDotNetReplicasInformationResponsePropertiesGenerated } from './replicasInformationResponseProperties.gb';
import { buildJsReplicasInformationResponsePropertiesGenerated } from './replicasInformationResponseProperties.gb';

export function buildDotNetReplicasInformationResponseProperties(jsObject: any): any {
    return buildDotNetReplicasInformationResponsePropertiesGenerated(jsObject);
}

export function buildJsReplicasInformationResponseProperties(dotNetObject: any): any {
    return buildJsReplicasInformationResponsePropertiesGenerated(dotNetObject);
}
