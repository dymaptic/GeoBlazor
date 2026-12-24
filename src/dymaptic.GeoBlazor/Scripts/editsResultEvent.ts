import { buildDotNetEditsResultEventGenerated } from './editsResultEvent.gb';
import { buildJsEditsResultEventGenerated } from './editsResultEvent.gb';

export function buildDotNetEditsResultEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetEditsResultEventGenerated(jsObject, layerId, viewId);
}

export function buildJsEditsResultEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsEditsResultEventGenerated(dotNetObject, layerId, viewId);
}
