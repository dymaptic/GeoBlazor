// override generated code in this file
import VideoLayerGenerated from './videoLayer.gb';
import type VideoLayer from '@arcgis/core/layers/VideoLayer';

export default class VideoLayerWrapper extends VideoLayerGenerated {

    constructor(layer: VideoLayer) {
        super(layer);
    }

}

export async function buildDotNetVideoLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoLayerGenerated } = await import('./videoLayer.gb');
    return await buildDotNetVideoLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsVideoLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoLayerGenerated } = await import('./videoLayer.gb');
    return await buildJsVideoLayerGenerated(dotNetObject, layerId, viewId);
}
