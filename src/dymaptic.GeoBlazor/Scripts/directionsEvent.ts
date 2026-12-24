import { buildDotNetDirectionsEventGenerated } from './directionsEvent.gb';
import { buildJsDirectionsEventGenerated } from './directionsEvent.gb';

export function buildDotNetDirectionsEvent(jsObject: any): any {
    return buildDotNetDirectionsEventGenerated(jsObject);
}

export function buildJsDirectionsEvent(dotNetObject: any): any {
    return buildJsDirectionsEventGenerated(dotNetObject);
}
