import { buildDotNetPlacesQueryResultPropertiesGenerated } from './placesQueryResultProperties.gb';
import { buildJsPlacesQueryResultPropertiesGenerated } from './placesQueryResultProperties.gb';

export function buildDotNetPlacesQueryResultProperties(jsObject: any): any {
    return buildDotNetPlacesQueryResultPropertiesGenerated(jsObject);
}

export function buildJsPlacesQueryResultProperties(dotNetObject: any): any {
    return buildJsPlacesQueryResultPropertiesGenerated(dotNetObject);
}
