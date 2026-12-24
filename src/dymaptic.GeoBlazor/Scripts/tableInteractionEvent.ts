import { buildJsTableInteractionEventGenerated } from './tableInteractionEvent.gb';
import { buildDotNetTableInteractionEventGenerated } from './tableInteractionEvent.gb';

export function buildDotNetTableInteractionEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetTableInteractionEventGenerated(jsObject, layerId, viewId);
}

export function buildJsTableInteractionEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsTableInteractionEventGenerated(dotNetObject, layerId, viewId);
}
