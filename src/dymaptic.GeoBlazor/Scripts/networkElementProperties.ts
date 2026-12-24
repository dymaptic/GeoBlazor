import { buildDotNetNetworkElementPropertiesGenerated } from './networkElementProperties.gb';
import { buildJsNetworkElementPropertiesGenerated } from './networkElementProperties.gb';

export function buildDotNetNetworkElementProperties(jsObject: any): any {
    return buildDotNetNetworkElementPropertiesGenerated(jsObject);
}

export function buildJsNetworkElementProperties(dotNetObject: any): any {
    return buildJsNetworkElementPropertiesGenerated(dotNetObject);
}
