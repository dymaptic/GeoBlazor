import GroupLayerViewGenerated from './groupLayerView.gb';
// override generated code in this file
import type GroupLayerView from '@arcgis/core/views/layers/GroupLayerView';

export async function buildJsGroupLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupLayerViewGenerated } = await import('./groupLayerView.gb');
    return await buildJsGroupLayerViewGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGroupLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupLayerViewGenerated } = await import('./groupLayerView.gb');
    return await buildDotNetGroupLayerViewGenerated(jsObject, layerId, viewId);
}

export default class GroupLayerViewWrapper extends GroupLayerViewGenerated {

    constructor(component: GroupLayerView<any>) {
        super(component);
    }
    
}
