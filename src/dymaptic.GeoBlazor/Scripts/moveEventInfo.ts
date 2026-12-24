import { buildJsMoveEventInfoGenerated } from './moveEventInfo.gb';
import { buildDotNetMoveEventInfoGenerated } from './moveEventInfo.gb';
export function buildJsMoveEventInfo(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsMoveEventInfoGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetMoveEventInfo(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetMoveEventInfoGenerated(jsObject, layerId, viewId);
}
