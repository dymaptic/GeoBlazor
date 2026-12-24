import { buildJsGoToParameters2DGenerated } from './goToParameters2D.gb';
import { buildDotNetGoToParameters2DGenerated } from './goToParameters2D.gb';
export function buildDotNetGoToParameters2D(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetGoToParameters2DGenerated(jsObject, layerId, viewId);
}

export function buildJsGoToParameters2D(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsGoToParameters2DGenerated(dotNetObject, layerId, viewId);
}
