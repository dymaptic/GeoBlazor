import { buildJsAttachmentInputGenerated } from './attachmentInput.gb';
import { buildDotNetAttachmentInputGenerated } from './attachmentInput.gb';

export function buildDotNetAttachmentInput(jsObject: any): any {
    return buildDotNetAttachmentInputGenerated(jsObject);
}

export function buildJsAttachmentInput(dotNetObject: any): any {
    return buildJsAttachmentInputGenerated(dotNetObject);
}
