import { buildDotNetAddAttachmentEditGenerated } from './addAttachmentEdit.gb';
import { buildJsAddAttachmentEditGenerated } from './addAttachmentEdit.gb';

export function buildDotNetAddAttachmentEdit(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetAddAttachmentEditGenerated(jsObject, layerId, viewId);
}

export function buildJsAddAttachmentEdit(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsAddAttachmentEditGenerated(dotNetObject, layerId, viewId);
}
