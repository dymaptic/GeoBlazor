import { buildDotNetLocationToAddressParametersGenerated } from './locationToAddressParameters.gb';
import { buildJsLocationToAddressParametersGenerated } from './locationToAddressParameters.gb';

export function buildDotNetLocationToAddressParameters(jsObject: any): any {
    return buildDotNetLocationToAddressParametersGenerated(jsObject);
}

export function buildJsLocationToAddressParameters(dotNetObject: any): any {
    return buildJsLocationToAddressParametersGenerated(dotNetObject);
}
