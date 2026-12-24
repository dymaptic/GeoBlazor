// override generated code in this file
import IntegratedMeshLayerGenerated from './integratedMeshLayer.gb';
import type IntegratedMeshLayer from '@arcgis/core/layers/IntegratedMeshLayer';

export default class IntegratedMeshLayerWrapper extends IntegratedMeshLayerGenerated {

    constructor(layer: IntegratedMeshLayer) {
        super(layer);
    }
    
    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetIntegratedMeshLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsIntegratedMeshLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIntegratedMeshLayerGenerated } = await import('./integratedMeshLayer.gb');
    return await buildJsIntegratedMeshLayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetIntegratedMeshLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIntegratedMeshLayerGenerated } = await import('./integratedMeshLayer.gb');
    return await buildDotNetIntegratedMeshLayerGenerated(jsObject, layerId, viewId);
}
