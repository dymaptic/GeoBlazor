import { buildDotNetActionColumnConfigGenerated } from './actionColumnConfig.gb';
import { buildJsActionColumnConfigGenerated } from './actionColumnConfig.gb';

export function buildDotNetActionColumnConfig(jsObject: any): any {
    return buildDotNetActionColumnConfigGenerated(jsObject);
}

export function buildJsActionColumnConfig(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsActionColumnConfigGenerated(dotNetObject, layerId, viewId);
}
