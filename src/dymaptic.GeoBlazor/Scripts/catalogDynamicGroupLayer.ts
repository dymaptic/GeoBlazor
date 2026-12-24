// override generated code in this file
import CatalogDynamicGroupLayerGenerated from './catalogDynamicGroupLayer.gb';
import type CatalogDynamicGroupLayer from '@arcgis/core/layers/catalog/CatalogDynamicGroupLayer';

export default class CatalogDynamicGroupLayerWrapper extends CatalogDynamicGroupLayerGenerated {

    constructor(layer: CatalogDynamicGroupLayer) {
        super(layer);
    }

}

export async function buildDotNetCatalogDynamicGroupLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogDynamicGroupLayerGenerated } = await import('./catalogDynamicGroupLayer.gb');
    return await buildDotNetCatalogDynamicGroupLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogDynamicGroupLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogDynamicGroupLayerGenerated } = await import('./catalogDynamicGroupLayer.gb');
    return await buildJsCatalogDynamicGroupLayerGenerated(dotNetObject, layerId, viewId);
}
