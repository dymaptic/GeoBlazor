import ImageryTileLayerViewGenerated from './imageryTileLayerView.gb';
// override generated code in this file
import type ImageryTileLayerView from '@arcgis/core/views/layers/ImageryTileLayerView';

export async function buildJsImageryTileLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsImageryTileLayerViewGenerated } = await import('./imageryTileLayerView.gb');
    return await buildJsImageryTileLayerViewGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetImageryTileLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetImageryTileLayerViewGenerated } = await import('./imageryTileLayerView.gb');
    return await buildDotNetImageryTileLayerViewGenerated(jsObject, layerId, viewId);
}

export default class ImageryTileLayerViewWrapper extends ImageryTileLayerViewGenerated {

    constructor(component: ImageryTileLayerView) {
        super(component);
    }
    
}
