import { buildDotNetAddressesToLocationsParametersGenerated } from './addressesToLocationsParameters.gb';
import { buildJsAddressesToLocationsParametersGenerated } from './addressesToLocationsParameters.gb';

export function buildDotNetAddressesToLocationsParameters(jsObject: any): any {
    return buildDotNetAddressesToLocationsParametersGenerated(jsObject);
}

export function buildJsAddressesToLocationsParameters(dotNetObject: any): any {
    return buildJsAddressesToLocationsParametersGenerated(dotNetObject);
}
