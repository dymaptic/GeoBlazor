export async function buildJsFetchItemsResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsFetchItemsResultGenerated} = await import('./fetchItemsResult.gb');
    return await buildJsFetchItemsResultGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetFetchItemsResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetFetchItemsResultGenerated} = await import('./fetchItemsResult.gb');
    return await buildDotNetFetchItemsResultGenerated(jsObject, layerId, viewId);
}
