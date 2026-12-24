import { buildDotNetPlacesQueryParametersGenerated } from './placesQueryParameters.gb';
import { buildJsPlacesQueryParametersGenerated } from './placesQueryParameters.gb';

export function buildDotNetPlacesQueryParameters(jsObject: any): any {
    return buildDotNetPlacesQueryParametersGenerated(jsObject);
}

export function buildJsPlacesQueryParameters(dotNetObject: any): any {
    return buildJsPlacesQueryParametersGenerated(dotNetObject);
}
