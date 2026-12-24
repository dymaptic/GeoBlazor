import type PolylineDrawAction from '@arcgis/core/views/draw/PolylineDrawAction';
import PolylineDrawActionGenerated from './polylineDrawAction.gb';
export async function buildDotNetPolylineDrawAction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolylineDrawActionGenerated } = await import('./polylineDrawAction.gb');
    return await buildDotNetPolylineDrawActionGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolylineDrawAction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolylineDrawActionGenerated } = await import('./polylineDrawAction.gb');
    return await buildJsPolylineDrawActionGenerated(dotNetObject, layerId, viewId);
}

export default class PolylineDrawActionWrapper extends PolylineDrawActionGenerated {

    constructor(component: PolylineDrawAction) {
        super(component);
    }

}
