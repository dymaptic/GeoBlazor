// override generated code in this file
import ImageryLayerGenerated from './imageryLayer.gb';
import type ImageryLayer from '@arcgis/core/layers/ImageryLayer';

export default class ImageryLayerWrapper extends ImageryLayerGenerated {

    constructor(layer: ImageryLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetImageryLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsImageryLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsImageryLayerGenerated} = await import('./imageryLayer.gb');
    return await buildJsImageryLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetImageryLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetImageryLayerGenerated} = await import('./imageryLayer.gb');
    return await buildDotNetImageryLayerGenerated(jsObject, layerId, viewId);
}
