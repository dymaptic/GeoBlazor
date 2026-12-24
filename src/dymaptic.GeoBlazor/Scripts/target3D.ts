import { buildDotNetTarget3DGenerated } from './target3D.gb';
import { buildJsTarget3DGenerated } from './target3D.gb';

export function buildDotNetTarget3D(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetTarget3DGenerated(jsObject, layerId, viewId);
}

export function buildJsTarget3D(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsTarget3DGenerated(dotNetObject, layerId, viewId);
}
