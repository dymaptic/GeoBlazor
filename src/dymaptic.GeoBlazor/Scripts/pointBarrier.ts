// override generated code in this file
import PointBarrierGenerated from './pointBarrier.gb';
import type PointBarrier from '@arcgis/core/rest/support/PointBarrier';

export default class PointBarrierWrapper extends PointBarrierGenerated {

    constructor(component: PointBarrier) {
        super(component);
    }

}

export async function buildDotNetPointBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPointBarrierGenerated } = await import('./pointBarrier.gb');
    return await buildDotNetPointBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsPointBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPointBarrierGenerated } = await import('./pointBarrier.gb');
    return await buildJsPointBarrierGenerated(dotNetObject, layerId, viewId);
}
