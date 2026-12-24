import { buildJsAttachmentQueryGenerated } from './attachmentQuery.gb';
import { buildDotNetAttachmentQueryGenerated } from './attachmentQuery.gb';

export function buildDotNetAttachmentQuery(jsObject: any): any {
    return buildDotNetAttachmentQueryGenerated(jsObject);
}

export function buildJsAttachmentQuery(dotNetObject: any): any {
    return buildJsAttachmentQueryGenerated(dotNetObject);
}
