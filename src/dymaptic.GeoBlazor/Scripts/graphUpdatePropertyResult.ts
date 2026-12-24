
export async function buildDotNetGraphUpdatePropertyResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphUpdatePropertyResultGenerated } = await import('./graphUpdatePropertyResult.gb');
    return await buildDotNetGraphUpdatePropertyResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphUpdatePropertyResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphUpdatePropertyResultGenerated } = await import('./graphUpdatePropertyResult.gb');
    return await buildJsGraphUpdatePropertyResultGenerated(dotNetObject, layerId, viewId);
}

