// override generated code in this file
import SubtypeGroupLayerViewGenerated from './subtypeGroupLayerView.gb';
import type SubtypeGroupLayerView from '@arcgis/core/views/layers/SubtypeGroupLayerView';

export default class SubtypeGroupLayerViewWrapper extends SubtypeGroupLayerViewGenerated {

    constructor(component: SubtypeGroupLayerView) {
        super(component);
    }

}

export async function buildDotNetSubtypeGroupLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubtypeGroupLayerViewGenerated } = await import('./subtypeGroupLayerView.gb');
    return await buildDotNetSubtypeGroupLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubtypeGroupLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubtypeGroupLayerViewGenerated } = await import('./subtypeGroupLayerView.gb');
    return await buildJsSubtypeGroupLayerViewGenerated(dotNetObject, layerId, viewId);
}
