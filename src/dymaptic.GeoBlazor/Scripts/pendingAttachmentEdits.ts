import { buildDotNetPendingAttachmentEditsGenerated } from './pendingAttachmentEdits.gb';
import { buildJsPendingAttachmentEditsGenerated } from './pendingAttachmentEdits.gb';

export function buildDotNetPendingAttachmentEdits(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetPendingAttachmentEditsGenerated(jsObject, layerId, viewId);
}

export function buildJsPendingAttachmentEdits(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsPendingAttachmentEditsGenerated(dotNetObject, layerId, viewId);
}
