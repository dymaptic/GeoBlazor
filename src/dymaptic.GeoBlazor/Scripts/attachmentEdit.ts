import { buildJsAttachmentEditGenerated } from './attachmentEdit.gb';
import { buildDotNetAttachmentEditGenerated } from './attachmentEdit.gb';

export function buildDotNetAttachmentEdit(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetAttachmentEditGenerated(jsObject, layerId, viewId);
}

export function buildJsAttachmentEdit(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsAttachmentEditGenerated(dotNetObject, layerId, viewId);
}
