export async function buildDotNetSuggestResults(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSuggestResultsGenerated } = await import('./suggestResults.gb');
    return await buildDotNetSuggestResultsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSuggestResults(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSuggestResultsGenerated } = await import('./suggestResults.gb');
    return await buildJsSuggestResultsGenerated(dotNetObject, layerId, viewId);
}
