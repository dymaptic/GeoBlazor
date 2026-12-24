// override generated code in this file
import ElevationLayerGenerated from './elevationLayer.gb';
import type ElevationLayer from '@arcgis/core/layers/ElevationLayer';
export default class ElevationLayerWrapper extends ElevationLayerGenerated {

    constructor(layer: ElevationLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetElevationLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsElevationLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationLayerGenerated } = await import('./elevationLayer.gb');
    return await buildJsElevationLayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetElevationLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationLayerGenerated } = await import('./elevationLayer.gb');
    return await buildDotNetElevationLayerGenerated(jsObject, layerId, viewId);
}
