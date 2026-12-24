import { buildDotNetDirectionsOptionGenerated } from './directionsOption.gb';
import { buildJsDirectionsOptionGenerated } from './directionsOption.gb';

export function buildDotNetDirectionsOption(jsObject: any): any {
    return buildDotNetDirectionsOptionGenerated(jsObject);
}

export function buildJsDirectionsOption(dotNetObject: any): any {
    return buildJsDirectionsOptionGenerated(dotNetObject);
}
