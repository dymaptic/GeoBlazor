// override generated code in this file
import LayerFeatureFilterGenerated from './layerFeatureFilter.gb';
import type FeatureFilter from '@arcgis/core/layers/support/FeatureFilter';

export default class LayerFeatureFilterWrapper extends LayerFeatureFilterGenerated {

    constructor(component: FeatureFilter) {
        super(component);
    }

}

export async function buildDotNetLayerFeatureFilter(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerFeatureFilterGenerated } = await import('./layerFeatureFilter.gb');
    return await buildDotNetLayerFeatureFilterGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerFeatureFilter(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerFeatureFilterGenerated } = await import('./layerFeatureFilter.gb');
    return await buildJsLayerFeatureFilterGenerated(dotNetObject, layerId, viewId);
}
