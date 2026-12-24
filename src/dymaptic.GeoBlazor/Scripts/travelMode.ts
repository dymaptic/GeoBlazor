import { buildDotNetTravelModeGenerated } from './travelMode.gb';
import { buildJsTravelModeGenerated } from './travelMode.gb';

export function buildDotNetTravelMode(jsObject: any): any {
    return buildDotNetTravelModeGenerated(jsObject);
}

export function buildJsTravelMode(dotNetObject: any): any {
    return buildJsTravelModeGenerated(dotNetObject);
}
