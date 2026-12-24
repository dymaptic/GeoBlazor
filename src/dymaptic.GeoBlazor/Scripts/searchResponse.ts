export async function buildJsSearchResponse(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchResponseGenerated } = await import('./searchResponse.gb');
    return await buildJsSearchResponseGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetSearchResponse(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSearchResponseGenerated } = await import('./searchResponse.gb');
    return await buildDotNetSearchResponseGenerated(jsObject, layerId, viewId);
}
