import { buildJsAttachmentsContentGenerated } from './attachmentsContent.gb';
import { buildDotNetAttachmentsContentGenerated } from './attachmentsContent.gb';

export function buildDotNetAttachmentsContent(jsObject: any): any {
    return buildDotNetAttachmentsContentGenerated(jsObject);
}

export function buildJsAttachmentsContent(dotNetObject: any): any {
    return buildJsAttachmentsContentGenerated(dotNetObject);
}
