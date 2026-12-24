export async function buildJsBookmarkOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBookmarkOptionsGenerated } = await import('./bookmarkOptions.gb');
    return await buildJsBookmarkOptionsGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBookmarkOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBookmarkOptionsGenerated } = await import('./bookmarkOptions.gb');
    return await buildDotNetBookmarkOptionsGenerated(jsObject, layerId, viewId);
}
