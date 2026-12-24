import { buildJsServiceEditsGenerated } from './serviceEdits.gb';
import { buildDotNetServiceEditsGenerated } from './serviceEdits.gb';

export function buildDotNetServiceEdits(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetServiceEditsGenerated(jsObject, layerId, viewId);
}

export function buildJsServiceEdits(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsServiceEditsGenerated(dotNetObject, layerId, viewId);
}
