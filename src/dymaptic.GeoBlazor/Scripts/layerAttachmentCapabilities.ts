import { buildDotNetLayerAttachmentCapabilitiesGenerated } from './layerAttachmentCapabilities.gb';
import { buildJsLayerAttachmentCapabilitiesGenerated } from './layerAttachmentCapabilities.gb';

export function buildDotNetLayerAttachmentCapabilities(jsObject: any): any {
    return buildDotNetLayerAttachmentCapabilitiesGenerated(jsObject);
}

export function buildJsLayerAttachmentCapabilities(dotNetObject: any): any {
    return buildJsLayerAttachmentCapabilitiesGenerated(dotNetObject);
}
