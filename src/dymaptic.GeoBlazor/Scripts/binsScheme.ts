import { buildJsBinsSchemeGenerated } from './binsScheme.gb';
import { buildDotNetBinsSchemeGenerated } from './binsScheme.gb';

export function buildDotNetBinsScheme(jsObject: any): any {
    return buildDotNetBinsSchemeGenerated(jsObject);
}

export function buildJsBinsScheme(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsBinsSchemeGenerated(dotNetObject, layerId, viewId);
}
