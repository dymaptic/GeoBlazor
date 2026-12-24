// override generated code in this file
import LineOfSightLayerGenerated from './lineOfSightLayer.gb';
import type LineOfSightLayer from '@arcgis/core/layers/LineOfSightLayer';

export default class LineOfSightLayerWrapper extends LineOfSightLayerGenerated {

    constructor(layer: LineOfSightLayer) {
        super(layer);
    }
    
    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetLineOfSightLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsLineOfSightLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightLayerGenerated } = await import('./lineOfSightLayer.gb');
    return await buildJsLineOfSightLayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLineOfSightLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLineOfSightLayerGenerated } = await import('./lineOfSightLayer.gb');
    return await buildDotNetLineOfSightLayerGenerated(jsObject, layerId, viewId);
}
