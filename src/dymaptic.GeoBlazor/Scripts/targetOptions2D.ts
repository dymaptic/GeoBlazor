import { buildDotNetTargetOptions2DGenerated } from './targetOptions2D.gb';
import { buildJsTargetOptions2DGenerated } from './targetOptions2D.gb';
export function buildDotNetTargetOptions2D(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetTargetOptions2DGenerated(jsObject, layerId, viewId);
}

export function buildJsTargetOptions2D(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsTargetOptions2DGenerated(dotNetObject, layerId, viewId);
}
