import { buildDotNetUpdateAttachmentCapabilitiesGenerated } from './updateAttachmentCapabilities.gb';
import { buildJsUpdateAttachmentCapabilitiesGenerated } from './updateAttachmentCapabilities.gb';

export function buildDotNetUpdateAttachmentCapabilities(jsObject: any): any {
    return buildDotNetUpdateAttachmentCapabilitiesGenerated(jsObject);
}

export function buildJsUpdateAttachmentCapabilities(dotNetObject: any): any {
    return buildJsUpdateAttachmentCapabilitiesGenerated(dotNetObject);
}
