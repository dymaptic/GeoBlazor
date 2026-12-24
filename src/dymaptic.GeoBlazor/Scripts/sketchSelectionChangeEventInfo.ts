import { buildDotNetSketchSelectionChangeEventInfoGenerated } from './sketchSelectionChangeEventInfo.gb';
import { buildJsSketchSelectionChangeEventInfoGenerated } from './sketchSelectionChangeEventInfo.gb';

export function buildDotNetSketchSelectionChangeEventInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetSketchSelectionChangeEventInfoGenerated(jsObject, layerId, viewId);
}

export function buildJsSketchSelectionChangeEventInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsSketchSelectionChangeEventInfoGenerated(dotNetObject, layerId, viewId);
}
