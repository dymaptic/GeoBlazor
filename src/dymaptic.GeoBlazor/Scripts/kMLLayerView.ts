import KMLLayerViewGenerated from './kMLLayerView.gb';
import type KMLLayerView from '@arcgis/core/views/layers/KMLLayerView';
export async function buildJsKMLLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsKMLLayerViewGenerated} = await import('./kMLLayerView.gb');
    return await buildJsKMLLayerViewGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetKMLLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetKMLLayerViewGenerated} = await import('./kMLLayerView.gb');
    return await buildDotNetKMLLayerViewGenerated(jsObject, layerId, viewId);
}

export default class KMLLayerViewWrapper extends KMLLayerViewGenerated {

    constructor(component: KMLLayerView) {
        super(component);
    }

}
