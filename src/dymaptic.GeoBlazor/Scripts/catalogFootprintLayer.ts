// override generated code in this file
import CatalogFootprintLayerGenerated from './catalogFootprintLayer.gb';
import type CatalogFootprintLayer from '@arcgis/core/layers/catalog/CatalogFootprintLayer';

export default class CatalogFootprintLayerWrapper extends CatalogFootprintLayerGenerated {

    constructor(layer: CatalogFootprintLayer) {
        super(layer);
    }

}

export async function buildDotNetCatalogFootprintLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogFootprintLayerGenerated } = await import('./catalogFootprintLayer.gb');
    return await buildDotNetCatalogFootprintLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogFootprintLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogFootprintLayerGenerated } = await import('./catalogFootprintLayer.gb');
    return await buildJsCatalogFootprintLayerGenerated(dotNetObject, layerId, viewId);
}
