
export async function buildDotNetBasemapGalleryItemItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBasemapGalleryItemItemGenerated } = await import('./basemapGalleryItemItem.gb');
    return await buildDotNetBasemapGalleryItemItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsBasemapGalleryItemItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapGalleryItemItemGenerated } = await import('./basemapGalleryItemItem.gb');
    return await buildJsBasemapGalleryItemItemGenerated(dotNetObject, layerId, viewId);
}
