// override generated code in this file
import WCSLayerGenerated from './wCSLayer.gb';
import type WCSLayer from '@arcgis/core/layers/WCSLayer';

export default class WCSLayerWrapper extends WCSLayerGenerated {

    constructor(layer: WCSLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetWCSLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsWCSLayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsWCSLayerGenerated} = await import('./wCSLayer.gb');
    return await buildJsWCSLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetWCSLayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetWCSLayerGenerated} = await import('./wCSLayer.gb');
    return await buildDotNetWCSLayerGenerated(jsObject, layerId, viewId);
}
