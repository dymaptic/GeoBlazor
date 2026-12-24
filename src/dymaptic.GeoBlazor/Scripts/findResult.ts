import { buildDotNetFindResultGenerated } from './findResult.gb';
import { buildJsFindResultGenerated } from './findResult.gb';

export function buildDotNetFindResult(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFindResultGenerated(jsObject, layerId, viewId);
}

export function buildJsFindResult(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFindResultGenerated(dotNetObject, layerId, viewId);
}
