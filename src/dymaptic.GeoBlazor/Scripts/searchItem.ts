import { buildDotNetSearchItemGenerated } from './searchItem.gb';
import { buildJsSearchItemGenerated } from './searchItem.gb';

export function buildDotNetSearchItem(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetSearchItemGenerated(jsObject, layerId, viewId);
}

export function buildJsSearchItem(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSearchItemGenerated(dotNetObject, layerId, viewId);
}
