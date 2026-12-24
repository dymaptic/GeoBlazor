import { buildDotNetMetadataCapabilitiesGenerated } from './metadataCapabilities.gb';
import { buildJsMetadataCapabilitiesGenerated } from './metadataCapabilities.gb';

export function buildDotNetMetadataCapabilities(jsObject: any): any {
    return buildDotNetMetadataCapabilitiesGenerated(jsObject);
}

export function buildJsMetadataCapabilities(dotNetObject: any): any {
    return buildJsMetadataCapabilitiesGenerated(dotNetObject);
}
