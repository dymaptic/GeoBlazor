import { buildDotNetTravelModePropertiesGenerated } from './travelModeProperties.gb';
import { buildJsTravelModePropertiesGenerated } from './travelModeProperties.gb';

export function buildDotNetTravelModeProperties(jsObject: any): any {
    return buildDotNetTravelModePropertiesGenerated(jsObject);
}

export function buildJsTravelModeProperties(dotNetObject: any): any {
    return buildJsTravelModePropertiesGenerated(dotNetObject);
}
