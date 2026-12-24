import { buildJsCustomToolOptionsGenerated } from './customToolOptions.gb';
import { buildDotNetCustomToolOptionsGenerated } from './customToolOptions.gb';

export function buildDotNetCustomToolOptions(jsObject: any): any {
    return buildDotNetCustomToolOptionsGenerated(jsObject);
}

export function buildJsCustomToolOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsCustomToolOptionsGenerated(dotNetObject, layerId, viewId);
}
