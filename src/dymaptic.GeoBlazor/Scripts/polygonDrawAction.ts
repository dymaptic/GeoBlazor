import type PolygonDrawAction from '@arcgis/core/views/draw/PolygonDrawAction';
import PolygonDrawActionGenerated from './polygonDrawAction.gb';
export async function buildDotNetPolygonDrawAction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolygonDrawActionGenerated } = await import('./polygonDrawAction.gb');
    return await buildDotNetPolygonDrawActionGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolygonDrawAction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolygonDrawActionGenerated } = await import('./polygonDrawAction.gb');
    return await buildJsPolygonDrawActionGenerated(dotNetObject, layerId, viewId);
}

export default class PolygonDrawActionWrapper extends PolygonDrawActionGenerated {

    constructor(component: PolygonDrawAction) {
        super(component);
    }

}
