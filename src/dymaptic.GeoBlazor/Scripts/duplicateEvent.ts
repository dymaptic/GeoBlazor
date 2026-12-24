import { buildDotNetDuplicateEventGenerated } from './duplicateEvent.gb';
import { buildJsDuplicateEventGenerated } from './duplicateEvent.gb';

export function buildDotNetDuplicateEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetDuplicateEventGenerated(jsObject, layerId, viewId);
}

export function buildJsDuplicateEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsDuplicateEventGenerated(dotNetObject, layerId, viewId);
}
