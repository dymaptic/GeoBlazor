// override generated code in this file
import DimensionFeatureLayerGenerated from './dimensionFeatureLayer.gb';
import type DimensionFeatureLayer from '@arcgis/core/layers/DimensionFeatureLayer';

export default class DimensionFeatureLayerWrapper extends DimensionFeatureLayerGenerated {

    constructor(layer: DimensionFeatureLayer) {
        super(layer);
    }

}

export async function buildDotNetDimensionFeatureLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDimensionFeatureLayerGenerated } = await import('./dimensionFeatureLayer.gb');
    return await buildDotNetDimensionFeatureLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsDimensionFeatureLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDimensionFeatureLayerGenerated } = await import('./dimensionFeatureLayer.gb');
    return await buildJsDimensionFeatureLayerGenerated(dotNetObject, layerId, viewId);
}
