import { buildJsWFSCapabilitiesGenerated } from './wFSCapabilities.gb';
import { buildDotNetWFSCapabilitiesGenerated } from './wFSCapabilities.gb';

export function buildJsWFSCapabilities(dotNetObject: any): any {
    return buildJsWFSCapabilitiesGenerated(dotNetObject);
}

export function buildDotNetWFSCapabilities(jsObject: any): any {
    return buildDotNetWFSCapabilitiesGenerated(jsObject);
}
