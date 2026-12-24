import CatalogDynamicGroupLayerViewGenerated from './catalogDynamicGroupLayerView.gb';
// override generated code in this file
import type CatalogDynamicGroupLayerView from '@arcgis/core/views/layers/CatalogDynamicGroupLayerView';

export async function buildDotNetCatalogDynamicGroupLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogDynamicGroupLayerViewGenerated } = await import('./catalogDynamicGroupLayerView.gb');
    return await buildDotNetCatalogDynamicGroupLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogDynamicGroupLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogDynamicGroupLayerViewGenerated } = await import('./catalogDynamicGroupLayerView.gb');
    return await buildJsCatalogDynamicGroupLayerViewGenerated(dotNetObject, layerId, viewId);
}

export default class CatalogDynamicGroupLayerViewWrapper extends CatalogDynamicGroupLayerViewGenerated {

    constructor(component: CatalogDynamicGroupLayerView) {
        super(component);
    }
    
}
