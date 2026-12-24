import { buildDotNetPlaceResultPropertiesGenerated } from './placeResultProperties.gb';
import { buildJsPlaceResultPropertiesGenerated } from './placeResultProperties.gb';

export function buildDotNetPlaceResultProperties(jsObject: any): any {
    return buildDotNetPlaceResultPropertiesGenerated(jsObject);
}

export function buildJsPlaceResultProperties(dotNetObject: any): any {
    return buildJsPlaceResultPropertiesGenerated(dotNetObject);
}
