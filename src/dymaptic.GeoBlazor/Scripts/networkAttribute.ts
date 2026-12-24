import { buildDotNetNetworkAttributeGenerated } from './networkAttribute.gb';
import { buildJsNetworkAttributeGenerated } from './networkAttribute.gb';

export function buildDotNetNetworkAttribute(jsObject: any): any {
    return buildDotNetNetworkAttributeGenerated(jsObject);
}

export function buildJsNetworkAttribute(dotNetObject: any): any {
    return buildJsNetworkAttributeGenerated(dotNetObject);
}
