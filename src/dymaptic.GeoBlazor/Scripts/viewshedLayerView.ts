// override generated code in this file
import ViewshedLayerViewGenerated from './viewshedLayerView.gb';
import type ViewshedLayerView from '@arcgis/core/views/layers/ViewshedLayerView';

export default class ViewshedLayerViewWrapper extends ViewshedLayerViewGenerated {

    constructor(component: ViewshedLayerView) {
        super(component);
    }

}

export async function buildDotNetViewshedLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewshedLayerViewGenerated } = await import('./viewshedLayerView.gb');
    return await buildDotNetViewshedLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewshedLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewshedLayerViewGenerated } = await import('./viewshedLayerView.gb');
    return await buildJsViewshedLayerViewGenerated(dotNetObject, layerId, viewId);
}
