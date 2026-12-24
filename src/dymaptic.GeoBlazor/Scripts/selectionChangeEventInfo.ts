import { buildJsSelectionChangeEventInfoGenerated } from './selectionChangeEventInfo.gb';
import { buildDotNetSelectionChangeEventInfoGenerated } from './selectionChangeEventInfo.gb';
export function buildJsSelectionChangeEventInfo(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSelectionChangeEventInfoGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetSelectionChangeEventInfo(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetSelectionChangeEventInfoGenerated(jsObject, layerId, viewId);
}
