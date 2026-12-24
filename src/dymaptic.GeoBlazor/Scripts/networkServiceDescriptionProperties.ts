import { buildDotNetNetworkServiceDescriptionPropertiesGenerated } from './networkServiceDescriptionProperties.gb';
import { buildJsNetworkServiceDescriptionPropertiesGenerated } from './networkServiceDescriptionProperties.gb';

export function buildDotNetNetworkServiceDescriptionProperties(jsObject: any): any {
    return buildDotNetNetworkServiceDescriptionPropertiesGenerated(jsObject);
}

export function buildJsNetworkServiceDescriptionProperties(dotNetObject: any): any {
    return buildJsNetworkServiceDescriptionPropertiesGenerated(dotNetObject);
}
