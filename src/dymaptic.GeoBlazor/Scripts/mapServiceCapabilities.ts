import { buildJsMapServiceCapabilitiesGenerated } from './mapServiceCapabilities.gb';
import { buildDotNetMapServiceCapabilitiesGenerated } from './mapServiceCapabilities.gb';

export function buildDotNetMapServiceCapabilities(jsObject: any): any {
    return buildDotNetMapServiceCapabilitiesGenerated(jsObject);
}

export function buildJsMapServiceCapabilities(dotNetObject: any): any {
    return buildJsMapServiceCapabilitiesGenerated(dotNetObject);
}
