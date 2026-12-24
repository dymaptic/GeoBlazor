import { buildDotNetUndoEventGenerated } from './undoEvent.gb';
import { buildJsUndoEventGenerated } from './undoEvent.gb';

export function buildDotNetUndoEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetUndoEventGenerated(jsObject, layerId, viewId);
}

export function buildJsUndoEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsUndoEventGenerated(dotNetObject, layerId, viewId);
}
