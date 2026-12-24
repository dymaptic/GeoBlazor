// override generated code in this file
import VectorTileLayerGenerated from './vectorTileLayer.gb';
import type VectorTileLayer from '@arcgis/core/layers/VectorTileLayer';
export default class VectorTileLayerWrapper extends VectorTileLayerGenerated {

    constructor(layer: VectorTileLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetVectorTileLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsVectorTileLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsVectorTileLayerGenerated} = await import('./vectorTileLayer.gb');
    return await buildJsVectorTileLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetVectorTileLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetVectorTileLayerGenerated} = await import('./vectorTileLayer.gb');
    return await buildDotNetVectorTileLayerGenerated(jsObject, layerId, viewId);
}
