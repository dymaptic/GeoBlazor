import { buildJsTelecomNetworkElementGenerated } from './telecomNetworkElement.gb';
import { buildDotNetTelecomNetworkElementGenerated } from './telecomNetworkElement.gb';

export function buildDotNetTelecomNetworkElement(jsObject: any): any {
    return buildDotNetTelecomNetworkElementGenerated(jsObject);
}

export function buildJsTelecomNetworkElement(dotNetObject: any): any {
    return buildJsTelecomNetworkElementGenerated(dotNetObject);
}
