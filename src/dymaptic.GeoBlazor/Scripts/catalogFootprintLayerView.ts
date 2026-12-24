// override generated code in this file
import CatalogFootprintLayerViewGenerated from './catalogFootprintLayerView.gb';
import type CatalogFootprintLayerView from '@arcgis/core/views/layers/CatalogFootprintLayerView';

export default class CatalogFootprintLayerViewWrapper extends CatalogFootprintLayerViewGenerated {

    constructor(component: CatalogFootprintLayerView) {
        super(component);
    }
    
}

export async function buildDotNetCatalogFootprintLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogFootprintLayerViewGenerated } = await import('./catalogFootprintLayerView.gb');
    return await buildDotNetCatalogFootprintLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogFootprintLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogFootprintLayerViewGenerated } = await import('./catalogFootprintLayerView.gb');
    return await buildJsCatalogFootprintLayerViewGenerated(dotNetObject, layerId, viewId);
}
