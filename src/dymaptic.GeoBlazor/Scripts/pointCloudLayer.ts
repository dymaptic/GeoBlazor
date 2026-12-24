// override generated code in this file
import PointCloudLayerGenerated from './pointCloudLayer.gb';
import type PointCloudLayer from '@arcgis/core/layers/PointCloudLayer';

export default class PointCloudLayerWrapper extends PointCloudLayerGenerated {

    constructor(layer: PointCloudLayer) {
        super(layer);
    }

}

export async function buildDotNetPointCloudLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPointCloudLayerGenerated } = await import('./pointCloudLayer.gb');
    return await buildDotNetPointCloudLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsPointCloudLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPointCloudLayerGenerated } = await import('./pointCloudLayer.gb');
    return await buildJsPointCloudLayerGenerated(dotNetObject, layerId, viewId);
}
