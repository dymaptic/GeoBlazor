export async function buildJsDeleteItemsResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsDeleteItemsResultGenerated} = await import('./deleteItemsResult.gb');
    return await buildJsDeleteItemsResultGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetDeleteItemsResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetDeleteItemsResultGenerated} = await import('./deleteItemsResult.gb');
    return await buildDotNetDeleteItemsResultGenerated(jsObject, layerId, viewId);
}
