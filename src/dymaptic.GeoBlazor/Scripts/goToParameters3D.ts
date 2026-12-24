import { buildJsGoToParameters3DGenerated } from './goToParameters3D.gb';
import { buildDotNetGoToParameters3DGenerated } from './goToParameters3D.gb';
export function buildDotNetGoToParameters3D(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetGoToParameters3DGenerated(jsObject, layerId, viewId);
}

export function buildJsGoToParameters3D(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsGoToParameters3DGenerated(dotNetObject, layerId, viewId);
}
