// override generated code in this file
import BingMapsLayerGenerated from './bingMapsLayer.gb';
import type BingMapsLayer from '@arcgis/core/layers/BingMapsLayer';

export default class BingMapsLayerWrapper extends BingMapsLayerGenerated {

    constructor(layer: BingMapsLayer) {
        super(layer);
    }

}

export async function buildDotNetBingMapsLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBingMapsLayerGenerated } = await import('./bingMapsLayer.gb');
    return await buildDotNetBingMapsLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsBingMapsLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBingMapsLayerGenerated } = await import('./bingMapsLayer.gb');
    return await buildJsBingMapsLayerGenerated(dotNetObject, layerId, viewId);
}
