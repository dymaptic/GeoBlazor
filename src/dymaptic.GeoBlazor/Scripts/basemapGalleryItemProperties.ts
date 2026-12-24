
export async function buildDotNetBasemapGalleryItemProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBasemapGalleryItemPropertiesGenerated } = await import('./basemapGalleryItemProperties.gb');
    return await buildDotNetBasemapGalleryItemPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsBasemapGalleryItemProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapGalleryItemPropertiesGenerated } = await import('./basemapGalleryItemProperties.gb');
    return await buildJsBasemapGalleryItemPropertiesGenerated(dotNetObject, layerId, viewId);
}
