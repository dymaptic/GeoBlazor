
export async function buildDotNetSearchResultValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSearchResultValueGenerated } = await import('./searchResultValue.gb');
    return await buildDotNetSearchResultValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsSearchResultValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchResultValueGenerated } = await import('./searchResultValue.gb');
    return await buildJsSearchResultValueGenerated(dotNetObject, layerId, viewId);
}
