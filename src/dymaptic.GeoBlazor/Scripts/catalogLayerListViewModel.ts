// override generated code in this file
import CatalogLayerListViewModelGenerated from './catalogLayerListViewModel.gb';
import type CatalogLayerListViewModel from '@arcgis/core/widgets/CatalogLayerList/CatalogLayerListViewModel';

export default class CatalogLayerListViewModelWrapper extends CatalogLayerListViewModelGenerated {

    constructor(component: CatalogLayerListViewModel) {
        super(component);
    }

}

export async function buildDotNetCatalogLayerListViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogLayerListViewModelGenerated } = await import('./catalogLayerListViewModel.gb');
    return await buildDotNetCatalogLayerListViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogLayerListViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogLayerListViewModelGenerated } = await import('./catalogLayerListViewModel.gb');
    return await buildJsCatalogLayerListViewModelGenerated(dotNetObject, layerId, viewId);
}
