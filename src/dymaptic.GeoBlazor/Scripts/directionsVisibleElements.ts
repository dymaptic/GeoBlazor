import { buildJsDirectionsVisibleElementsGenerated } from './directionsVisibleElements.gb';
import { buildDotNetDirectionsVisibleElementsGenerated } from './directionsVisibleElements.gb';

export function buildDotNetDirectionsVisibleElements(jsObject: any): any {
    return buildDotNetDirectionsVisibleElementsGenerated(jsObject);
}

export function buildJsDirectionsVisibleElements(dotNetObject: any): any {
    return buildJsDirectionsVisibleElementsGenerated(dotNetObject);
}
