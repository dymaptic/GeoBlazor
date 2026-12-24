export async function buildJsIBasemapGalleryWidgetSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIBasemapGalleryWidgetSourceGenerated } = await import('./iBasemapGalleryWidgetSource.gb');
    return await buildJsIBasemapGalleryWidgetSourceGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetIBasemapGalleryWidgetSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIBasemapGalleryWidgetSourceGenerated } = await import('./iBasemapGalleryWidgetSource.gb');
    return await buildDotNetIBasemapGalleryWidgetSourceGenerated(jsObject, layerId, viewId);
}
