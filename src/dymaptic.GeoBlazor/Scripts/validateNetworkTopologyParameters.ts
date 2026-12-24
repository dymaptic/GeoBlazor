import { buildDotNetValidateNetworkTopologyParametersGenerated } from './validateNetworkTopologyParameters.gb';
import { buildJsValidateNetworkTopologyParametersGenerated } from './validateNetworkTopologyParameters.gb';

export function buildDotNetValidateNetworkTopologyParameters(jsObject: any): any {
    return buildDotNetValidateNetworkTopologyParametersGenerated(jsObject);
}

export function buildJsValidateNetworkTopologyParameters(dotNetObject: any): any {
    return buildJsValidateNetworkTopologyParametersGenerated(dotNetObject);
}
