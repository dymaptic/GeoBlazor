import { buildDotNetNetworkServiceDescriptionGenerated } from './networkServiceDescription.gb';
import { buildJsNetworkServiceDescriptionGenerated } from './networkServiceDescription.gb';

export function buildDotNetNetworkServiceDescription(jsObject: any): any {
    return buildDotNetNetworkServiceDescriptionGenerated(jsObject);
}

export function buildJsNetworkServiceDescription(dotNetObject: any): any {
    return buildJsNetworkServiceDescriptionGenerated(dotNetObject);
}
