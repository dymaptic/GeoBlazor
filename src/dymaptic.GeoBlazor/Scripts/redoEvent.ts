import { buildDotNetRedoEventGenerated } from './redoEvent.gb';
import { buildJsRedoEventGenerated } from './redoEvent.gb';

export function buildDotNetRedoEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetRedoEventGenerated(jsObject, layerId, viewId);
}

export function buildJsRedoEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsRedoEventGenerated(dotNetObject, layerId, viewId);
}
