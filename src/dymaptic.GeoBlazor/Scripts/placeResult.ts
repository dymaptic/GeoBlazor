import { buildJsPlaceResultGenerated } from './placeResult.gb';
import { buildDotNetPlaceResultGenerated } from './placeResult.gb';

export function buildDotNetPlaceResult(jsObject: any): any {
    return buildDotNetPlaceResultGenerated(jsObject);
}

export function buildJsPlaceResult(dotNetObject: any): any {
    return buildJsPlaceResultGenerated(dotNetObject);
}
