import { buildDotNetServiceEditsResultGenerated } from './serviceEditsResult.gb';
import { buildJsServiceEditsResultGenerated } from './serviceEditsResult.gb';

export function buildDotNetServiceEditsResult(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetServiceEditsResultGenerated(jsObject, layerId, viewId);
}

export function buildJsServiceEditsResult(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsServiceEditsResultGenerated(dotNetObject, layerId, viewId);
}
