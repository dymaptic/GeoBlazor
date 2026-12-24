// override generated code in this file
import MediaLayerViewGenerated from './mediaLayerView.gb';
import type MediaLayerView from '@arcgis/core/views/layers/MediaLayerView';

export default class MediaLayerViewWrapper extends MediaLayerViewGenerated {

    constructor(component: MediaLayerView) {
        super(component);
    }

}

export async function buildDotNetMediaLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMediaLayerViewGenerated } = await import('./mediaLayerView.gb');
    return await buildDotNetMediaLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsMediaLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMediaLayerViewGenerated } = await import('./mediaLayerView.gb');
    return await buildJsMediaLayerViewGenerated(dotNetObject, layerId, viewId);
}
