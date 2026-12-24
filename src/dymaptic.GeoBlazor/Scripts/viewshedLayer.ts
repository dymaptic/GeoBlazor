// override generated code in this file
import ViewshedLayerGenerated from './viewshedLayer.gb';
import type ViewshedLayer from '@arcgis/core/layers/ViewshedLayer';

export default class ViewshedLayerWrapper extends ViewshedLayerGenerated {

    constructor(layer: ViewshedLayer) {
        super(layer);
    }

}

export async function buildDotNetViewshedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewshedLayerGenerated } = await import('./viewshedLayer.gb');
    return await buildDotNetViewshedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewshedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewshedLayerGenerated } = await import('./viewshedLayer.gb');
    return await buildJsViewshedLayerGenerated(dotNetObject, layerId, viewId);
}
