// override generated code in this file
import IntegratedMesh3DTilesLayerGenerated from './integratedMesh3DTilesLayer.gb';
import type IntegratedMesh3DTilesLayer from '@arcgis/core/layers/IntegratedMesh3DTilesLayer';

export default class IntegratedMesh3DTilesLayerWrapper extends IntegratedMesh3DTilesLayerGenerated {

    constructor(layer: IntegratedMesh3DTilesLayer) {
        super(layer);
    }
 
    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetIntegratedMesh3DTilesLayer(result, this.layerId, this.viewId);
    }
}

export async function buildJsIntegratedMesh3DTilesLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIntegratedMesh3DTilesLayerGenerated } = await import('./integratedMesh3DTilesLayer.gb');
    return await buildJsIntegratedMesh3DTilesLayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetIntegratedMesh3DTilesLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIntegratedMesh3DTilesLayerGenerated } = await import('./integratedMesh3DTilesLayer.gb');
    return await buildDotNetIntegratedMesh3DTilesLayerGenerated(jsObject, layerId, viewId);
}
