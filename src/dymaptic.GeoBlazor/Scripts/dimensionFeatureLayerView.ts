// override generated code in this file
import DimensionFeatureLayerViewGenerated from './dimensionFeatureLayerView.gb';
import type DimensionFeatureLayerView from '@arcgis/core/views/layers/DimensionFeatureLayerView';

export default class DimensionFeatureLayerViewWrapper extends DimensionFeatureLayerViewGenerated {

    constructor(component: DimensionFeatureLayerView) {
        super(component);
    }

}

export async function buildDotNetDimensionFeatureLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDimensionFeatureLayerViewGenerated } = await import('./dimensionFeatureLayerView.gb');
    return await buildDotNetDimensionFeatureLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsDimensionFeatureLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDimensionFeatureLayerViewGenerated } = await import('./dimensionFeatureLayerView.gb');
    return await buildJsDimensionFeatureLayerViewGenerated(dotNetObject, layerId, viewId);
}
