
export async function buildJsBasemapView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapViewGenerated } = await import('./basemapView.gb');
    return await buildJsBasemapViewGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetBasemapView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBasemapViewGenerated } = await import('./basemapView.gb');
    return await buildDotNetBasemapViewGenerated(jsObject, layerId, viewId);
}
