
export async function buildDotNetBasemapGalleryViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBasemapGalleryViewModelPropertiesGenerated } =
        await import('./basemapGalleryViewModelProperties.gb');
    return await buildDotNetBasemapGalleryViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsBasemapGalleryViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapGalleryViewModelPropertiesGenerated } =
        await import('./basemapGalleryViewModelProperties.gb');
    return await buildJsBasemapGalleryViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
