export async function buildJsFetchResourcesResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsFetchResourcesResultGenerated} = await import('./fetchResourcesResult.gb');
    return await buildJsFetchResourcesResultGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetFetchResourcesResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetFetchResourcesResultGenerated} = await import('./fetchResourcesResult.gb');
    return await buildDotNetFetchResourcesResultGenerated(jsObject, layerId, viewId);
}
