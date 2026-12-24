
export async function buildDotNetSuggestResultValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSuggestResultValueGenerated } = await import('./suggestResultValue.gb');
    return await buildDotNetSuggestResultValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsSuggestResultValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSuggestResultValueGenerated } = await import('./suggestResultValue.gb');
    return await buildJsSuggestResultValueGenerated(dotNetObject, layerId, viewId);
}
