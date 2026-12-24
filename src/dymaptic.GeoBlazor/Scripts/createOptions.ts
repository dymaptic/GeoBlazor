import { buildDotNetCreateOptionsGenerated } from './createOptions.gb';
import { buildJsCreateOptionsGenerated } from './createOptions.gb';

export function buildDotNetCreateOptions(jsObject: any): any {
    return buildDotNetCreateOptionsGenerated(jsObject);
}

export function buildJsCreateOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsCreateOptionsGenerated(dotNetObject, layerId, viewId);
}
