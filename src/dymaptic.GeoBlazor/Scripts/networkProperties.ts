import { buildDotNetNetworkPropertiesGenerated } from './networkProperties.gb';
import { buildJsNetworkPropertiesGenerated } from './networkProperties.gb';

export function buildDotNetNetworkProperties(jsObject: any): any {
    return buildDotNetNetworkPropertiesGenerated(jsObject);
}

export function buildJsNetworkProperties(dotNetObject: any): any {
    return buildJsNetworkPropertiesGenerated(dotNetObject);
}
