// override generated code in this file
import UnknownLayerGenerated from './unknownLayer.gb';
import type UnknownLayer from '@arcgis/core/layers/UnknownLayer';
export default class UnknownLayerWrapper extends UnknownLayerGenerated {

    constructor(layer: UnknownLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetUnknownLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsUnknownLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUnknownLayerGenerated } = await import('./unknownLayer.gb');
    return await buildJsUnknownLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetUnknownLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUnknownLayerGenerated } = await import('./unknownLayer.gb');
    return await buildDotNetUnknownLayerGenerated(jsObject, layerId, viewId);
}
