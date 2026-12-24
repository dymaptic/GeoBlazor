// override generated code in this file
import GaussianSplatLayerGenerated from './gaussianSplatLayer.gb';
import type GaussianSplatLayer from '@arcgis/core/layers/GaussianSplatLayer';

export default class GaussianSplatLayerWrapper extends GaussianSplatLayerGenerated {

    constructor(layer: GaussianSplatLayer) {
        super(layer);
    }

}

export async function buildDotNetGaussianSplatLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGaussianSplatLayerGenerated } = await import('./gaussianSplatLayer.gb');
    return await buildDotNetGaussianSplatLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsGaussianSplatLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGaussianSplatLayerGenerated } = await import('./gaussianSplatLayer.gb');
    return await buildJsGaussianSplatLayerGenerated(dotNetObject, layerId, viewId);
}
