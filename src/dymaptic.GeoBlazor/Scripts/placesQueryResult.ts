import { buildJsPlacesQueryResultGenerated } from './placesQueryResult.gb';
import { buildDotNetPlacesQueryResultGenerated } from './placesQueryResult.gb';

export function buildDotNetPlacesQueryResult(jsObject: any): any {
    return buildDotNetPlacesQueryResultGenerated(jsObject);
}

export function buildJsPlacesQueryResult(dotNetObject: any): any {
    return buildJsPlacesQueryResultGenerated(dotNetObject);
}
