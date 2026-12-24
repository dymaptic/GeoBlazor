import { buildDotNetDeleteAttachmentEditGenerated } from './deleteAttachmentEdit.gb';
import { buildJsDeleteAttachmentEditGenerated } from './deleteAttachmentEdit.gb';

export function buildDotNetDeleteAttachmentEdit(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetDeleteAttachmentEditGenerated(jsObject, layerId, viewId);
}

export function buildJsDeleteAttachmentEdit(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsDeleteAttachmentEditGenerated(dotNetObject, layerId, viewId);
}
