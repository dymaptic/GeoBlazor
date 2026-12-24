
export async function buildDotNetMapBasemapView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMapBasemapViewGenerated } = await import('./mapBasemapView.gb');
    return await buildDotNetMapBasemapViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsMapBasemapView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMapBasemapViewGenerated } = await import('./mapBasemapView.gb');
    return await buildJsMapBasemapViewGenerated(dotNetObject, layerId, viewId);
}
