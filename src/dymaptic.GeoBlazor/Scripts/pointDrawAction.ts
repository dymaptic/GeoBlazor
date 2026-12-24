import type PointDrawAction from '@arcgis/core/views/draw/PointDrawAction';
import PointDrawActionGenerated from './pointDrawAction.gb';
export async function buildDotNetPointDrawAction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPointDrawActionGenerated } = await import('./pointDrawAction.gb');
    return await buildDotNetPointDrawActionGenerated(jsObject, layerId, viewId);
}

export async function buildJsPointDrawAction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPointDrawActionGenerated } = await import('./pointDrawAction.gb');
    return await buildJsPointDrawActionGenerated(dotNetObject, layerId, viewId);
}

export default class PointDrawActionWrapper extends PointDrawActionGenerated {

    constructor(component: PointDrawAction) {
        super(component);
    }

}
