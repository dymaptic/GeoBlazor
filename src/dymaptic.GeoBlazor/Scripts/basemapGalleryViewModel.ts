// override generated code in this file
import BasemapGalleryViewModelGenerated from './basemapGalleryViewModel.gb';
import type BasemapGalleryViewModel from '@arcgis/core/widgets/BasemapGallery/BasemapGalleryViewModel';

export default class BasemapGalleryViewModelWrapper extends BasemapGalleryViewModelGenerated {

    constructor(component: BasemapGalleryViewModel) {
        super(component);
    }

}

export async function buildJsBasemapGalleryViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsBasemapGalleryViewModelGenerated} = await import('./basemapGalleryViewModel.gb');
    return await buildJsBasemapGalleryViewModelGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBasemapGalleryViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetBasemapGalleryViewModelGenerated} = await import('./basemapGalleryViewModel.gb');
    return await buildDotNetBasemapGalleryViewModelGenerated(jsObject, layerId, viewId);
}
