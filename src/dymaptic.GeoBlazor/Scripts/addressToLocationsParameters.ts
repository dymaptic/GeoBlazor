import { buildDotNetAddressToLocationsParametersGenerated } from './addressToLocationsParameters.gb';
import { buildJsAddressToLocationsParametersGenerated } from './addressToLocationsParameters.gb';

export function buildDotNetAddressToLocationsParameters(jsObject: any): any {
    return buildDotNetAddressToLocationsParametersGenerated(jsObject);
}

export function buildJsAddressToLocationsParameters(dotNetObject: any): any {
    return buildJsAddressToLocationsParametersGenerated(dotNetObject);
}
