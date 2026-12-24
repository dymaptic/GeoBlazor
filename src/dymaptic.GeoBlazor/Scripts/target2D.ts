import { buildDotNetTarget2DGenerated } from './target2D.gb';
import { buildJsTarget2DGenerated } from './target2D.gb';

export function buildDotNetTarget2D(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetTarget2DGenerated(jsObject, layerId, viewId);
}

export function buildJsTarget2D(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsTarget2DGenerated(dotNetObject, layerId, viewId);
}
