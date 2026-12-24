import { buildDotNetEditsGenerated } from './edits.gb';
import { buildJsEditsGenerated } from './edits.gb';

export function buildDotNetEdits(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetEditsGenerated(jsObject, layerId, viewId);
}

export function buildJsEdits(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsEditsGenerated(dotNetObject, layerId, viewId);
}
