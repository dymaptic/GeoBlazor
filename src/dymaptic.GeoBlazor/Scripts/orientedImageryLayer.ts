// override generated code in this file
import OrientedImageryLayerGenerated from './orientedImageryLayer.gb';
import type OrientedImageryLayer from '@arcgis/core/layers/OrientedImageryLayer';

export default class OrientedImageryLayerWrapper extends OrientedImageryLayerGenerated {

    constructor(layer: OrientedImageryLayer) {
        super(layer);
    }

}

export async function buildDotNetOrientedImageryLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryLayerGenerated } = await import('./orientedImageryLayer.gb');
    return await buildDotNetOrientedImageryLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryLayerGenerated } = await import('./orientedImageryLayer.gb');
    return await buildJsOrientedImageryLayerGenerated(dotNetObject, layerId, viewId);
}
