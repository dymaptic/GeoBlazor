import { buildDotNetArcadeResultTypeGenerated } from './arcadeResultType.gb';
import { buildJsArcadeResultTypeGenerated } from './arcadeResultType.gb';

export function buildDotNetArcadeResultType(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetArcadeResultTypeGenerated(jsObject, layerId, viewId);
}

export function buildJsArcadeResultType(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsArcadeResultTypeGenerated(dotNetObject, layerId, viewId);
}
