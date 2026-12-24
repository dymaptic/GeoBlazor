// override generated code in this file
import MediaLayerGenerated from './mediaLayer.gb';
import type MediaLayer from '@arcgis/core/layers/MediaLayer';

export default class MediaLayerWrapper extends MediaLayerGenerated {

    constructor(layer: MediaLayer) {
        super(layer);
    }

}

export async function buildDotNetMediaLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMediaLayerGenerated } = await import('./mediaLayer.gb');
    return await buildDotNetMediaLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsMediaLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMediaLayerGenerated } = await import('./mediaLayer.gb');
    return await buildJsMediaLayerGenerated(dotNetObject, layerId, viewId);
}
