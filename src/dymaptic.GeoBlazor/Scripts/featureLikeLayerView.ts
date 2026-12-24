// override generated code in this file
import FeatureLikeLayerViewGenerated from './featureLikeLayerView.gb';
import type FeatureLikeLayerView from '@arcgis/core/views/layers/FeatureLikeLayerView';

export default class FeatureLikeLayerViewWrapper extends FeatureLikeLayerViewGenerated {

    constructor(component: FeatureLikeLayerView) {
        super(component);
    }

}

export async function buildDotNetFeatureLikeLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureLikeLayerViewGenerated } = await import('./featureLikeLayerView.gb');
    return await buildDotNetFeatureLikeLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureLikeLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureLikeLayerViewGenerated } = await import('./featureLikeLayerView.gb');
    return await buildJsFeatureLikeLayerViewGenerated(dotNetObject, layerId, viewId);
}
