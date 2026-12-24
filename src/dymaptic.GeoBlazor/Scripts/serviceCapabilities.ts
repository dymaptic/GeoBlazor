import { buildJsServiceCapabilitiesGenerated } from './serviceCapabilities.gb';
import { buildDotNetServiceCapabilitiesGenerated } from './serviceCapabilities.gb';

export function buildDotNetServiceCapabilities(jsObject: any): any {
    return buildDotNetServiceCapabilitiesGenerated(jsObject);
}

export function buildJsServiceCapabilities(dotNetObject: any): any {
    return buildJsServiceCapabilitiesGenerated(dotNetObject);
}
