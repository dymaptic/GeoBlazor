// override generated code in this file
import CatalogLayerGenerated from './catalogLayer.gb';
import type CatalogLayer from '@arcgis/core/layers/CatalogLayer';

export default class CatalogLayerWrapper extends CatalogLayerGenerated {

    constructor(layer: CatalogLayer) {
        super(layer);
    }

}

export async function buildDotNetCatalogLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogLayerGenerated } = await import('./catalogLayer.gb');
    return await buildDotNetCatalogLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogLayerGenerated } = await import('./catalogLayer.gb');
    return await buildJsCatalogLayerGenerated(dotNetObject, layerId, viewId);
}
