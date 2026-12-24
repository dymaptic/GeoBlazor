import { buildDotNetAttachmentGenerated } from './attachment.gb';
import { buildJsAttachmentGenerated } from './attachment.gb';

export function buildDotNetAttachment(jsObject: any): any {
    return buildDotNetAttachmentGenerated(jsObject);
}

export function buildJsAttachment(dotNetObject: any): any {
    return buildJsAttachmentGenerated(dotNetObject);
}
