export async function buildDotNetSearchResults(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSearchResultsGenerated } = await import('./searchResults.gb');
    return await buildDotNetSearchResultsGenerated(jsObject, layerId, viewId);

}

export async function buildJsSearchResults(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchResultsGenerated } = await import('./searchResults.gb');
    return await buildJsSearchResultsGenerated(dotNetObject, layerId, viewId);
}
