
export async function buildDotNetGraphDeletePropertyResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDeletePropertyResultGenerated } = await import('./graphDeletePropertyResult.gb');
    return await buildDotNetGraphDeletePropertyResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphDeletePropertyResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDeletePropertyResultGenerated } = await import('./graphDeletePropertyResult.gb');
    return await buildJsGraphDeletePropertyResultGenerated(dotNetObject, layerId, viewId);
}

