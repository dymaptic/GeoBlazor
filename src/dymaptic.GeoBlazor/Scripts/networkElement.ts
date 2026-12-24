import { buildDotNetNetworkElementGenerated } from './networkElement.gb';
import { buildJsNetworkElementGenerated } from './networkElement.gb';

export function buildDotNetNetworkElement(jsObject: any): any {
    return buildDotNetNetworkElementGenerated(jsObject);
}

export function buildJsNetworkElement(dotNetObject: any): any {
    return buildJsNetworkElementGenerated(dotNetObject);
}
