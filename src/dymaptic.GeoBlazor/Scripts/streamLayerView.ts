// override generated code in this file
import StreamLayerViewGenerated from './streamLayerView.gb';
import type StreamLayerView from '@arcgis/core/views/layers/StreamLayerView';

export default class StreamLayerViewWrapper extends StreamLayerViewGenerated {

    constructor(component: StreamLayerView) {
        super(component);
    }

}

export async function buildDotNetStreamLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetStreamLayerViewGenerated } = await import('./streamLayerView.gb');
    return await buildDotNetStreamLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsStreamLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsStreamLayerViewGenerated } = await import('./streamLayerView.gb');
    return await buildJsStreamLayerViewGenerated(dotNetObject, layerId, viewId);
}
