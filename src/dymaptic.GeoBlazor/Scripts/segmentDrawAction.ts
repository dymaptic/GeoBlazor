import type SegmentDrawAction from '@arcgis/core/views/draw/SegmentDrawAction';
import SegmentDrawActionGenerated from './segmentDrawAction.gb';
export async function buildDotNetSegmentDrawAction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSegmentDrawActionGenerated } = await import('./segmentDrawAction.gb');
    return await buildDotNetSegmentDrawActionGenerated(jsObject, layerId, viewId);
}

export async function buildJsSegmentDrawAction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSegmentDrawActionGenerated } = await import('./segmentDrawAction.gb');
    return await buildJsSegmentDrawActionGenerated(dotNetObject, layerId, viewId);
}

export default class SegmentDrawActionWrapper extends SegmentDrawActionGenerated {

    constructor(component: SegmentDrawAction) {
        super(component);
    }

}
