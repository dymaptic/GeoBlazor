import { buildDotNetUpdateAttachmentEditGenerated } from './updateAttachmentEdit.gb';
import { buildJsUpdateAttachmentEditGenerated } from './updateAttachmentEdit.gb';

export function buildDotNetUpdateAttachmentEdit(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetUpdateAttachmentEditGenerated(jsObject, layerId, viewId);
}

export function buildJsUpdateAttachmentEdit(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsUpdateAttachmentEditGenerated(dotNetObject, layerId, viewId);
}
