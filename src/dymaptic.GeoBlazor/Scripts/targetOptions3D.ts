import { buildDotNetTargetOptions3DGenerated } from './targetOptions3D.gb';
import { buildJsTargetOptions3DGenerated } from './targetOptions3D.gb';
export function buildDotNetTargetOptions3D(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetTargetOptions3DGenerated(jsObject, layerId, viewId);
}

export function buildJsTargetOptions3D(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsTargetOptions3DGenerated(dotNetObject, layerId, viewId);
}
