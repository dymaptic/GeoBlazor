import CatalogLayerViewGenerated from './catalogLayerView.gb';
// override generated code in this file
import type CatalogLayerView from '@arcgis/core/views/layers/CatalogLayerView';

export async function buildDotNetCatalogLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogLayerViewGenerated } = await import('./catalogLayerView.gb');
    return await buildDotNetCatalogLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogLayerViewGenerated } = await import('./catalogLayerView.gb');
    return await buildJsCatalogLayerViewGenerated(dotNetObject, layerId, viewId);
}

export default class CatalogLayerViewWrapper extends CatalogLayerViewGenerated {

    constructor(component: CatalogLayerView) {
        super(component);
    }
    
}
