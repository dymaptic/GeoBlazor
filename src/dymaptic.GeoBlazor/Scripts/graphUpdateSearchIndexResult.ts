
export async function buildDotNetGraphUpdateSearchIndexResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphUpdateSearchIndexResultGenerated } = await import('./graphUpdateSearchIndexResult.gb');
    return await buildDotNetGraphUpdateSearchIndexResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphUpdateSearchIndexResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphUpdateSearchIndexResultGenerated } = await import('./graphUpdateSearchIndexResult.gb');
    return await buildJsGraphUpdateSearchIndexResultGenerated(dotNetObject, layerId, viewId);
}

